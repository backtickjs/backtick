import {
  flattenScripts,
  type ParsedFile,
  parseSourceText,
} from "@backtickjs/compiler";
import type { Language } from "@volar/language-core";
import type ts from "typescript";

/**
 * The edits that import a name used at a position, on the side that reads it:
 * a script's name in the prelude, and the host's, `$name` and `${name}`
 * included, at the top of the file. TypeScript reads both sides' imports as
 * one file's, so it picks either.
 */
export function importOnItsSide(
  ts: typeof import("typescript"),
  language: Language<string>,
  position: number,
  changes: readonly ts.FileTextChanges[],
): ts.FileTextChanges[] {
  return changes.map((change) => {
    const { snapshot } = language.scripts.get(change.fileName) ?? {};
    const text = snapshot?.getText(0, snapshot.getLength()) ?? "";
    const file = parseSourceText(ts, change.fileName, text);
    const textChanges = change.textChanges.map((edit) =>
      moved(ts, file, isClientCode(file, position), edit),
    );
    return { ...change, textChanges };
  });
}

// Whether a position is in a script's own text: not in a `${…}`, nor a `$name`.
function isClientCode(
  { sourceFile, scripts }: ParsedFile,
  position: number,
): boolean {
  if (/\$\w+$/.test(sourceFile.text.slice(0, position))) {
    return false;
  }
  return [...flattenScripts(scripts)].some(({ sourceNode: { template } }) => {
    const spans = "templateSpans" in template ? template.templateSpans : [];
    const has = ({ pos, end }: ts.Node) => position >= pos && position <= end;
    return has(template) && !spans.some(({ expression }) => has(expression));
  });
}

// An edit as TypeScript wrote it if it adds a name to an import on the right
// side; else an import of its own, there.
function moved(
  ts: typeof import("typescript"),
  { sourceFile, prelude }: ParsedFile,
  toPrelude: boolean,
  edit: ts.TextChange,
): ts.TextChange {
  if (prelude === undefined) {
    return edit;
  }
  const { start, file: imports } = prelude;
  const end = start + imports.text.length;
  const at = edit.span.start;
  const inPrelude = at >= start && at <= end;
  const extended = (inPrelude ? imports : sourceFile).statements
    .filter(ts.isImportDeclaration)
    .find((node) => {
      const offset = inPrelude ? at - start : at;
      return offset > node.getStart() && offset < node.getEnd();
    });
  if (extended !== undefined && inPrelude === toPrelude) {
    return edit;
  }

  const name = edit.newText.replace(/^[\s,]+|[\s,]+$/g, "");
  const statement =
    extended === undefined
      ? edit.newText.trim()
      : `import { ${name} } from ${extended.moduleSpecifier.getText()};`;
  if (toPrelude) {
    const newLine = imports.text.endsWith("\n") ? "" : "\n";
    const newText = `${newLine}  ${statement}\n`;
    return { span: { start: end, length: 0 }, newText };
  }
  // There's one at least, of `prelude`.
  const last = sourceFile.statements.findLast(ts.isImportDeclaration)!;
  return {
    span: { start: last.getEnd(), length: 0 },
    newText: `\n${statement}`,
  };
}
