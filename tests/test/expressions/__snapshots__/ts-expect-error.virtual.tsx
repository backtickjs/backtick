import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";

// A checker directive written in a script covers the statement below it, as it
// does in TypeScript. The typecheck of this file is the assertion: it passes
// only while the error is there and the directive suppresses it.
const tsExpectError = cs.lift((() => () => {
  // @ts-expect-error: a string is not a number
  const __cs_count: number = "one";
  return __cs_count;
})());

it("tsExpectError", async (t) => {
  await snapshotCase(t, "tsExpectError", cs.lift((() => (cs.splice((tsExpectError)))())()));
});
