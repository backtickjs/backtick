import { it } from "node:test";
import { cs, type Client } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";

function add(lhs: Client<number>, rhs: Client<number>): Client<number> {
  return cs.lift(0 || (() => (cs.splice((lhs))) + (cs.splice((rhs))))());
}

it("spliceSharing", async (t) => {
  await snapshotCase(
    t,
    "spliceSharing",
    cs.lift(0 || (() => ({
      x: (cs.splice(add(cs.lift(0 || (() => 1)()), cs.lift(0 || (() => 2)())))),
      y: (cs.splice(add(cs.lift(0 || (() => 3)()), cs.lift(0 || (() => 4)())))),
    }))()),
  );
});
