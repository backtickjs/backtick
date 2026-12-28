import type ts from "typescript";

/** const <name> = <value>; */
export function constant(
  ts: typeof import("typescript"),
  name: ts.BindingName,
  value: ts.Expression,
): ts.VariableStatement {
  return ts.factory.createVariableStatement(
    undefined,
    ts.factory.createVariableDeclarationList(
      [ts.factory.createVariableDeclaration(name, undefined, undefined, value)],
      ts.NodeFlags.Const,
    ),
  );
}
