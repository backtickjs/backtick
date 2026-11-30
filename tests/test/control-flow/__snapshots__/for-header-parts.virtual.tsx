import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";

// Every part of the header is optional: this one declares nothing and updates
// nothing, leaving both to the block around it and the body.
const forHeaderParts = cs.lift(0 || (() => () => {
  let __cs_i = 0;
  let __cs_seen = "";
  for (; __cs_i < 3; ) {
    __cs_seen = __cs_seen + __cs_i;
    __cs_i = __cs_i + 1;
  }
  return __cs_seen;
})());

it("forHeaderParts", async (t) => {
  await snapshotCase(t, "forHeaderParts", cs.lift(0 || (() => (cs.splice((forHeaderParts)))())()));
});
