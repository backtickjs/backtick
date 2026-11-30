import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";

// A record read as pairs and built back from them: how a script makes a
// record whose keys it only learns when it runs.
const objectEntries = cs.lift(0 || (() => () => {
  const __cs_held = { n: 1, q: "ada" };
  const __cs_written = Object.fromEntries(
    Object.entries(__cs_held).map((__cs_pair) => [__cs_pair[0], JSON.stringify(__cs_pair[1])]),
  );
  return __cs_written.n + " " + __cs_written.q;
})());

it("objectEntries", async (t) => {
  await snapshotCase(t, "objectEntries", cs.lift(0 || (() => (cs.splice((objectEntries)))())()));
});
