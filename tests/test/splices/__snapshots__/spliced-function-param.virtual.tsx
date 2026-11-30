import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";

// A function is never spliceable — it can't cross the host/client boundary
// as data — but an annotation can still name a function type: the parameter
// receives a client-born function (here, a spliced script), already client
// currency, and passes through the annotation untouched.
const splicedFunctionParam = cs.lift(0 || (() => () => {
  const __cs_apply = (__cs_f: () => number) => __cs_f() + 1;
  return __cs_apply((cs.splice(cs.lift(0 || (() => () => 2)()))));
})());

it("splicedFunctionParam", async (t) => {
  await snapshotCase(t, "splicedFunctionParam", cs.lift(0 || (() => (cs.splice((splicedFunctionParam)))())()));
});
