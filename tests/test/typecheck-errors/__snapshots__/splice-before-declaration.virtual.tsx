import { cs } from "@backtickjs/core";

// A splice is read when the `cs` line runs, so reading a `const` declared
// after it is reported as TypeScript reports it for plain code. Outside a
// function of the script, TypeScript says so; in one, the compiler does (see
// `compile-errors/splice-before-declaration`). It's in a function never
// called, so nothing reads it at runtime.

export function inExpression() {
  // @ts-expect-error: Block-scoped variable 'size' used before its declaration.
  const doubled = cs.lift(0 || (() => (cs.splice((size))) * 2)());
  const size = 4;
  return doubled;
}
