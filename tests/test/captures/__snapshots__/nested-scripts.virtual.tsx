import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";

const nestedScripts = cs.lift(0 || (() => () => {
  const __cs_x = 0;
  return (cs.splice(cs.lift(0 || (() => __cs_x)())));
})());

it("nestedScripts", async (t) => {
  await snapshotCase(t, "nestedScripts", cs.lift(0 || (() => (cs.splice((nestedScripts)))())()));
});
