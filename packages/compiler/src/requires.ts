import type ts from "typescript";
import type { ResolvedScopes } from "./resolveBindings.js";

type Resolved = Pick<ResolvedScopes, "bindings" | "hostReferences">;

/**
 * Whether a script reads the client's `require` at `node`: not one the script
 * or its host file declares, nor another thing's name, as in `x.require`.
 */
export function readsRequire(
  ts: typeof import("typescript"),
  node: ts.Node,
  { bindings, hostReferences }: Resolved,
): node is ts.Identifier {
  if (
    !ts.isIdentifier(node) ||
    node.text !== "require" ||
    bindings.has(node) ||
    hostReferences.has(node)
  ) {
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
  resolved: Resolved,
): ts.StringLiteral | undefined {
  if (
    !ts.isCallExpression(node) ||
    !readsRequire(ts, node.expression, resolved) ||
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
