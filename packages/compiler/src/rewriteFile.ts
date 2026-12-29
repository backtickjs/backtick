import type ts from "typescript";
import type { Diagnostic } from "./diagnostics.js";
import { flattenScripts } from "./flattenScripts.js";
import { hashText } from "./hashText.js";
import { hostElementDiagnostics } from "./hostElements.js";
import type { ClientScript, ParsedFile } from "./parseFile.js";
import { preludeErrors } from "./preludeErrors.js";
import { preludeScript } from "./preludeScript.js";
import { removedImportDiagnostics } from "./removedImports.js";
import { type BindingResolution, resolveBindings } from "./resolveBindings.js";
import { type RewrittenScript, rewriteScript } from "./rewriteScript.js";
import { splicesReadEarly } from "./splicesReadEarly.js";

export interface RewrittenFile {
  sourceFile: ts.SourceFile;
  // its prelude among them, as the script it's short for
  scripts: Map<ts.TaggedTemplateExpression, RewrittenScript>;
  // what the compiled file calls its prelude
  preludeName: ts.Identifier;
  // every script's own bindings, by identifier (see `resolveBindings`)
  bindings: BindingResolution;
  // the scripts' identifiers that read a host binding (see `resolveBindings`)
  hostReferences: Set<ts.Identifier>;
  diagnostics: Diagnostic[];
}

export function rewriteFile(
  ts: typeof import("typescript"),
  parsedFile: ParsedFile,
  // the file's name, the same on every machine that compiles it
  sourceName = parsedFile.sourceFile.fileName,
): RewrittenFile {
  const sourceFile = parsedFile.sourceFile;

  const scripts = new Map<ts.TaggedTemplateExpression, RewrittenScript>();
  const diagnostics: Diagnostic[] = [...parsedFile.diagnostics];

  // One hash per file, shared by binding keys and script ids: both need to
  // distinguish this file from every other, a copy of it among them.
  const fileHash = hashText(`${sourceName}\n${sourceFile.text}`);

  const { bindings, hostReferences, params } = resolveBindings(
    ts,
    parsedFile,
    fileHash,
  );

  const { prelude } = parsedFile;
  const preludeName = ts.factory.createUniqueName("$prelude");
  const rewrite = (script: ClientScript): RewrittenScript =>
    rewriteScript(
      ts,
      script,
      fileHash,
      bindings,
      preludeName,
      params.get(script),
    );
  if (prelude !== undefined) {
    const errors = preludeErrors(ts, prelude);
    scripts.set(
      prelude.sourceNode,
      errors.length > 0
        ? { runtime: null, leftAsWritten: true, diagnostics: errors }
        : rewrite(preludeScript(ts, sourceFile, prelude)),
    );
  }
  for (const script of flattenScripts(parsedFile.scripts)) {
    scripts.set(script.sourceNode, rewrite(script));
  }
  for (const rewritten of scripts.values()) {
    diagnostics.push(...rewritten.diagnostics);
  }

  diagnostics.push(...removedImportDiagnostics(ts, sourceFile));
  diagnostics.push(...hostElementDiagnostics(ts, sourceFile));
  diagnostics.push(...splicesReadEarly(ts, parsedFile));

  return {
    sourceFile,
    scripts,
    preludeName,
    bindings,
    hostReferences,
    diagnostics,
  };
}
