import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";

// Where the two rules part company, pinned so a client implementer can see
// it: `names[9]` types as `string`, because TypeScript's indexed access says
// the element type, and reads as `undefined`, because the runtime read is total.
// Nothing faults; the type simply doesn't mention the floor under it.
const indexPastEnd = cs.lift(0 || (() => () => {
  const __cs_names = ["zero", "one"];
  return __cs_names[9];
})());

it("indexPastEnd", async (t) => {
  await snapshotCase(t, "indexPastEnd", cs.lift(0 || (() => (cs.splice((indexPastEnd)))())()));
});
