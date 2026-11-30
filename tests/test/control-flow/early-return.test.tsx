import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";

// A bare `return` exits a script early, with `undefined`.
const earlyReturn = cs`() => {
  let n = 0;
  if (n === 0) {
    return;
  }
  n = 1;
  return n;
}`;

it("earlyReturn", async (t) => {
  await snapshotCase(t, "earlyReturn", cs`$earlyReturn()`);
});
