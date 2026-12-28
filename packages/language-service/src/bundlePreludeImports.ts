import { unmangle } from "@backtickjs/compiler";
import type ts from "typescript";

// Internal to TypeScript: the module format an import is emitted in, by which
// the checker picks what its default import is.
interface EmitSyntaxHost {
  getEmitSyntaxForUsageLocation(
    file: ts.SourceFile,
    specifier: ts.StringLiteralLike,
  ): ts.ResolutionMode;
}

const patched = new WeakSet<ts.Program>();

/**
 * Has a program read a prelude's imports as a bundler does. Under `nodenext`,
 * TypeScript reads a default import from a CommonJS package as Node does, all
 * of `module.exports`, but a client gets the package's `default`. Call it
 * before the program checks anything.
 */
export function bundlePreludeImports(program: ts.Program): void {
  if (patched.has(program)) {
    return;
  }
  patched.add(program);
  const host = program as ts.Program & EmitSyntaxHost;
  const original = host.getEmitSyntaxForUsageLocation;
  host.getEmitSyntaxForUsageLocation = (file, specifier) =>
    isPrelude(specifier.parent) ? undefined : original(file, specifier);
}

// Only a prelude's imports have the compiler's prefix on their names.
function isPrelude(node: ts.Node): boolean {
  const { importClause } = node as Partial<ts.ImportDeclaration>;
  const bindings = importClause?.namedBindings;
  const name =
    importClause?.name ??
    (bindings && "elements" in bindings
      ? bindings.elements[0]?.name
      : bindings?.name);
  // `escapedText`, as `tsc`'s own nodes have no `text`.
  const written = name && String(name.escapedText);
  return written !== undefined && unmangle(written) !== written;
}
