import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";

// A nested script captures a variable's value, and an object's value is a
// reference: assigning to a member of a captured object writes the one object
// the enclosing script holds.
const capturedObjectAssignment = cs.lift(0 || (() => () => {
  const __cs_counter = { count: 0 };
  const __cs_bump = (cs.splice(cs.lift(0 || (() => () => {
    __cs_counter.count += 1;
  })())));
  __cs_bump();
  __cs_bump();
  return __cs_counter.count;
})());

it("capturedObjectAssignment", async (t) => {
  await snapshotCase(
    t,
    "capturedObjectAssignment",
    cs.lift(0 || (() => (cs.splice((capturedObjectAssignment)))())()),
  );
});
