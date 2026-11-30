import { it } from "node:test";
import { cs, type Client } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";

// A `$` inside a name is ordinary JavaScript — only the leading sigil is
// reserved for splices — so a `$`-bearing binding survives mangling, its
// `<name>$<fileHash>$<n>` binding key still parses from the right, and the
// threaded capture's display name recovers `foo$` intact.
function add(lhs: Client<number>): Client<number> {
  return cs.lift(0 || (() => (cs.splice((lhs))) + 2)());
}

const dollarName = cs.lift(0 || (() => () => {
  const __cs_foo$ = 1;
  return (cs.splice(add(cs.lift(0 || (() => __cs_foo$)()))));
})());

it("dollarName", async (t) => {
  await snapshotCase(t, "dollarName", cs.lift(0 || (() => (cs.splice((dollarName)))())()));
});
