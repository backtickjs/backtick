import { cs } from "@backtickjs/core";
const $module0 = {
  id: "3hvggloig4chv:11:18",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0() * 2;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAUqBA,QAAA,IAAAA,QAAA,EAAK,GAAG,CAAC","names":["$splice0"],"ignoreList":[],"sources":["typecheck-errors/splice-before-declaration.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
// A splice is read when the `cs` line runs, so reading a `const` declared
// after it is reported as TypeScript reports it for plain code. Outside a
// function of the script, TypeScript says so; in one, the compiler does (see
// `compile-errors/splice-before-declaration`). It's in a function never
// called, so nothing reads it at runtime.
export function inExpression() {
  // @ts-expect-error: Block-scoped variable 'size' used before its declaration.
  const doubled = cs.create($module0, [size]);
  const size = 4;
  return doubled;
}
