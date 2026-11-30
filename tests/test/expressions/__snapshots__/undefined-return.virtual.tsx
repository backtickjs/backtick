import { it } from "node:test";
import { cs, type Client } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";

// A host ascription putting `undefined` in a function's return, which is
// ordinary now that `undefined` is a value: the function stores, it calls, and
// what a call answers with is `string | undefined` on both sides of the
// boundary.
type Maybe = string | undefined;

const lying: Client<() => Maybe> = cs.lift(0 || (() => () => "hi")());

const undefinedReturn = cs.lift(0 || (() => () => {
  const __cs_stored = (cs.splice((lying)));
  const __cs_caught = (cs.splice((lying)))();
  return 1;
})());

it("undefinedReturn", async (t) => {
  await snapshotCase(t, "undefinedReturn", cs.lift(0 || (() => (cs.splice((undefinedReturn)))())()));
});
