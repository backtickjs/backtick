import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";

// An object's values in key order, and whether it holds a key: the check a
// script would otherwise write as `Object.keys(o).includes(k)`.
const objectValues = cs.lift(0 || (() => () => {
  const __cs_prices = { apple: 1, pear: 2 };
  return {
    values: Object.values(__cs_prices),
    holds: [Object.hasOwn(__cs_prices, "pear"), Object.hasOwn(__cs_prices, "plum")],
  };
})());

it("objectValues", async (t) => {
  await snapshotCase(t, "objectValues", cs.lift(0 || (() => (cs.splice((objectValues)))())()));
});
