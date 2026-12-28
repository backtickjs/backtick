import type ts from "typescript";
import type { Diagnostic } from "./diagnostics.js";

// Each `import … with { backtick: "client" }`, how a file got the client's
// packages up to 0.13: TypeScript takes any attribute, so nothing else says
// it's gone before Node refuses to load it.
export function removedImportDiagnostics(
  ts: typeof import("typescript"),
  sourceFile: ts.SourceFile,
): Diagnostic[] {
  return sourceFile.statements.flatMap((statement) => {
    const attributes = ts.isImportDeclaration(statement)
      ? statement.attributes
      : undefined;
    if (!attributes?.elements.some(({ name }) => name.text === "backtick")) {
      return [];
    }
    const { moduleSpecifier } = statement as ts.ImportDeclaration;
    const imported = sourceFile.text.slice(
      statement.getStart(sourceFile),
      moduleSpecifier.getEnd(),
    );
    return [
      {
        range: {
          start: attributes.getStart(sourceFile),
          end: attributes.getEnd(),
        },
        message:
          '`with { backtick: "client" }` was removed. Import the package in ' +
          `the file's prelude: const cs = prelude\`${imported};\`;`,
        category: ts.DiagnosticCategory.Error,
        code: 0,
      },
    ];
  });
}
