import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";

// A property literally named `...`, in a literal a spread also runs through —
// which is the one shape where a spread and a pair holding `...` sit in the
// same list. A pair is an array of its own, so its `...` is only a string.
const objectDotsKey = cs.lift(0 || (() => () => {
  const __cs_base = { a: 1 };
  return { ...__cs_base, "...": 2 };
})());

it("objectDotsKey", async (t) => {
  await snapshotCase(t, "objectDotsKey", cs.lift(0 || (() => (cs.splice((objectDotsKey)))())()));
});
