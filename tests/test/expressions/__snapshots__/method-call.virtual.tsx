import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";

const methodCall = cs.lift(0 || (() => () => {
  const __cs_greeting = "Hello";
  return __cs_greeting.concat(", ", "World").toUpperCase();
})());

it("methodCall", async (t) => {
  await snapshotCase(t, "methodCall", cs.lift(0 || (() => (cs.splice((methodCall)))())()));
});
