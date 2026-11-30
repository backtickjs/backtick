import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";

// A non-null assertion is the checker's alone, as `as` is: erased on the way
// to a bundle. `find` answers `number | undefined`; the script knows a row
// past 1 exists, and `!` says so.
const nonNullAssertion = cs.lift(0 || (() => () => {
  const __cs_rows = [1, 2, 3];
  const __cs_first = __cs_rows.find((__cs_row) => __cs_row > 1)!;

  return __cs_first * 10;
})());

it("nonNullAssertion", async (t) => {
  await snapshotCase(t, "nonNullAssertion", cs.lift(0 || (() => (cs.splice((nonNullAssertion)))())()));
});
