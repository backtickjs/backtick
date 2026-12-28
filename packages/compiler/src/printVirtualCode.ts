import type ts from "typescript";
import { buildMappings, type SourceMapping } from "./buildMappings.js";
import { flattenScripts } from "./flattenScripts.js";
import type { ClientScript, ParsedFile, Prelude, Splice } from "./parseFile.js";
import { importedNames } from "./preludeScript.js";
import type { RewrittenFile } from "./rewriteFile.js";
import { mayAwait } from "./rewriteScript.js";
import { append, type Segment, segmentsToString } from "./segmentsToString.js";
import { mangle } from "./unmangle.js";
import { virtualScript } from "./virtualScript.js";

interface VirtualizedFile {
  virtualCode: string;
  mappings: SourceMapping[];
}

export function printVirtualCode(
  ts: typeof import("typescript"),
  parsedFile: ParsedFile,
  rewrittenFile: RewrittenFile,
): VirtualizedFile {
  const { sourceFile } = parsedFile;
  const segments: Segment[] = [];

  let cursor = 0;
  for (const script of parsedFile.scripts) {
    const start = script.sourceNode.getStart(sourceFile);
    segments.push(...renderVerbatim(sourceFile.text, cursor, start - cursor));
    append(segments, renderScript(ts, sourceFile, rewrittenFile, script));
    cursor = script.sourceNode.getEnd();
  }
  segments.push(
    ...renderVerbatim(sourceFile.text, cursor, sourceFile.text.length - cursor),
  );
  if (parsedFile.prelude !== undefined) {
    segments.push(
      "\n",
      ...renderPrelude(ts, sourceFile, rewrittenFile, parsedFile.prelude),
    );
  }
  // A script with errors, as one is while it's typed, is there for what an
  // editor suggests in it. Last, as it may not parse, and nothing after it
  // would.
  for (const script of flattenScripts(parsedFile.scripts)) {
    if (rewrittenFile.scripts.get(script.sourceNode)?.leftAsWritten) {
      const written = writeScript(ts, sourceFile, rewrittenFile, script);
      segments.push("\n;");
      append(segments, written.map(unreported));
    }
  }

  return {
    virtualCode: segmentsToString(segments),
    mappings: buildMappings(segments),
  };
}

// A prelude's imports as the file's own, each name renamed as a script's are
// (`useState as __cs_useState`), so the host's code and its scripts don't read
// each other's. Last, so one that doesn't parse breaks nothing else.
function renderPrelude(
  ts: typeof import("typescript"),
  sourceFile: ts.SourceFile,
  rewrittenFile: RewrittenFile,
  prelude: Prelude,
): Segment[] {
  const segments: Segment[] = [];
  let at = prelude.start;
  for (const { name } of importedNames(ts, prelude)) {
    const start = prelude.start + name.getStart(prelude.file);
    const { length } = name.text;
    segments.push(...renderVerbatim(sourceFile.text, at, start - at));
    if (
      ts.isImportSpecifier(name.parent) &&
      name.parent.propertyName === undefined
    ) {
      segments.push([name.text, undefined, start, length], " as ");
    }
    segments.push([mangle(name.text), undefined, start, length]);
    at = start + length;
  }
  const end = prelude.start + prelude.file.text.length;
  segments.push(...renderVerbatim(sourceFile.text, at, end - at));
  // Its errors already said, nothing else is reported in it.
  const { leftAsWritten } = rewrittenFile.scripts.get(prelude.sourceNode)!;
  return leftAsWritten ? segments.map(unreported) : segments;
}

// Nothing is reported in it.
function unreported(segment: Segment): Segment {
  if (typeof segment === "string") {
    return segment;
  }
  const [text, source, start, length, data] = segment;
  return [
    text,
    source,
    start,
    length,
    { semantic: true, ...data, verification: false },
  ];
}

function renderScript(
  ts: typeof import("typescript"),
  sourceFile: ts.SourceFile,
  rewrittenFile: RewrittenFile,
  script: ClientScript,
): Segment[] {
  const rewritten = rewrittenFile.scripts.get(script.sourceNode);
  if (rewritten === undefined) {
    return [];
  }
  // Left as written, its errors already said: `never` fits wherever it
  // stands, so nothing else is reported for it.
  if (rewritten.leftAsWritten) {
    return ["cs.lift(undefined as never)"];
  }
  return writeScript(ts, sourceFile, rewrittenFile, script);
}

function writeScript(
  ts: typeof import("typescript"),
  sourceFile: ts.SourceFile,
  rewrittenFile: RewrittenFile,
  script: ClientScript,
): Segment[] {
  return virtualScript(ts, script, rewrittenFile, (splice) =>
    renderSplice(
      ts,
      sourceFile,
      rewrittenFile,
      splice,
      mayAwait(ts, script.sourceNode),
    ),
  );
}

// A splice's host code, each nested script rendered as a script wherever it's
// written. Where the host may await, an `await x` of its own is
// `cs.awaited(x)`: what the host's `await` gives, legal wherever in the script
// the splice stands. Elsewhere it's left as written, for the typechecker to
// refuse. An `await` in a function the splice holds is that function's own.
function renderSplice(
  ts: typeof import("typescript"),
  sourceFile: ts.SourceFile,
  rewrittenFile: RewrittenFile,
  splice: Splice,
  awaitable: boolean,
): Segment[] {
  const nested = new Map<ts.Node, ClientScript>(
    splice.scripts.map((script) => [script.sourceNode, script]),
  );
  const render = (node: ts.Node, own: boolean): Segment[] => {
    const script = nested.get(node);
    if (script !== undefined) {
      return renderScript(ts, sourceFile, rewrittenFile, script);
    }
    if (own && awaitable && ts.isAwaitExpression(node)) {
      return ["cs.awaited(", ...render(node.expression, own), ")"];
    }
    // As written, each child rendered in place.
    const inner = own && !ts.isFunctionLike(node);
    const segments: Segment[] = [];
    let at = node.getStart(sourceFile);
    ts.forEachChild(node, (child) => {
      const start = child.getStart(sourceFile);
      segments.push(...renderVerbatim(sourceFile.text, at, start - at));
      append(segments, render(child, inner));
      at = child.getEnd();
    });
    segments.push(...renderVerbatim(sourceFile.text, at, node.getEnd() - at));
    return segments;
  };
  return render(splice.expression, true);
}

function renderVerbatim(
  sourceText: string,
  start: number,
  length: number,
): Segment[] {
  if (length <= 0) {
    return [];
  }
  return [[sourceText.slice(start, start + length), undefined, start, length]];
}
