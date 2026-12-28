import type ts from "typescript";
import type { Diagnostic } from "./diagnostics.js";
import type { Prelude } from "./parseFile.js";
import { importedNames } from "./preludeScript.js";
import { parseDiagnostics } from "./rewriteScript.js";

/** What a prelude holds that it can't: it's imports of packages, and only that. */
export function preludeErrors(
  ts: typeof import("typescript"),
  { sourceNode, file, start }: Prelude,
): Diagnostic[] {
  const error = (
    from: number,
    to: number,
    message: string,
    code = 0,
  ): Diagnostic => ({
    range: { start: start + from, end: start + to },
    message,
    category: ts.DiagnosticCategory.Error,
    code,
  });
  const errorAt = (node: ts.Node, message: string): Diagnostic =>
    error(node.getStart(file), node.getEnd(), message);

  if (!ts.isNoSubstitutionTemplateLiteral(sourceNode.template)) {
    return [
      error(
        0,
        file.text.length,
        "A prelude can't hold a `${…}`: its imports are written out.",
      ),
    ];
  }
  const syntax = parseDiagnostics(file);
  if (syntax.length > 0) {
    return syntax.map(({ start, length, messageText, code }) =>
      error(
        start!,
        start! + length!,
        ts.flattenDiagnosticMessageText(messageText, "\n"),
        code,
      ),
    );
  }

  const errors: Diagnostic[] = [];
  for (const node of file.statements) {
    if (!ts.isImportDeclaration(node)) {
      errors.push(
        errorAt(
          node,
          "A prelude holds only imports. Write anything else as a script: " +
            "cs`…`.",
        ),
      );
      continue;
    }
    const { importClause, moduleSpecifier, attributes } = node;
    if ((moduleSpecifier as ts.StringLiteral).text.startsWith(".")) {
      errors.push(
        errorAt(
          moduleSpecifier,
          "A prelude imports packages: the client has none of the server's " +
            "files. Import it outside the prelude, and splice it with `$`.",
        ),
      );
    } else if (importClause === undefined) {
      const name = moduleSpecifier.getText(file);
      errors.push(
        errorAt(
          node,
          "An import in a prelude names what it takes. To only run the " +
            `package, require it in a script: cs\`require(${name})\`.`,
        ),
      );
    }
    if (attributes !== undefined) {
      errors.push(
        errorAt(attributes, "An import in a prelude can't have attributes."),
      );
    }
  }
  for (const { name } of importedNames(ts, { sourceNode, file, start })) {
    if (name.text === "require" || name.text.startsWith("$")) {
      const why =
        name.text === "require"
          ? "`require` is what gives a script the app's packages"
          : "a name with a `$` is a splice in a script";
      errors.push(
        errorAt(name, `Import this under another name, with \`as\`: ${why}.`),
      );
    }
  }
  return errors;
}
