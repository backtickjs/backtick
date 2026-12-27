import type ts from "typescript";

/**
 * Whether a script reads the client's `require` at `node`, which it can't
 * declare its own of: not another thing's name, as in `x.require`.
 */
export function readsRequire(
  ts: typeof import("typescript"),
  node: ts.Node,
): node is ts.Identifier {
  if (!ts.isIdentifier(node) || node.text !== "require") {
    return false;
  }
  const parent = node.parent as ts.Node & {
    name?: ts.Node;
    propertyName?: ts.Node;
  };
  return (
    ts.isShorthandPropertyAssignment(parent) ||
    (parent.name !== node && parent.propertyName !== node)
  );
}

/**
 * The name in `require("react")`, a package's: the client has none of the
 * server's files.
 */
export function requiredPackage(
  ts: typeof import("typescript"),
  node: ts.Node,
): ts.StringLiteral | undefined {
  if (
    !ts.isCallExpression(node) ||
    !readsRequire(ts, node.expression) ||
    node.questionDotToken !== undefined ||
    node.typeArguments !== undefined
  ) {
    return undefined;
  }
  const [name] = node.arguments;
  return name !== undefined &&
    ts.isStringLiteral(name) &&
    !name.text.startsWith(".")
    ? name
    : undefined;
}
