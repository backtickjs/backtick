import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";

// A value body that falls off the end completes with `undefined`.
const partialReturnScript = cs.lift(0 || (() => () => {
  let __cs_n = 1;
  if (__cs_n === 2) {
    return "some";
  }
})());

it("partialReturnScript", async (t) => {
  await snapshotCase(t, "partialReturnScript", cs.lift(0 || (() => (cs.splice((partialReturnScript)))())()));
});

const partialReturnArrow = cs.lift(0 || (() => () => {
  const __cs_pick = (__cs_b: boolean) => {
    if (__cs_b) {
      return "taken";
    }
  };
  return [__cs_pick(true), __cs_pick(false)];
})());

it("partialReturnArrow", async (t) => {
  await snapshotCase(t, "partialReturnArrow", cs.lift(0 || (() => (cs.splice((partialReturnArrow)))())()));
});
