import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";

const methodCall = cs`() => {
  const greeting = "Hello";
  return greeting.concat(", ", "World").toUpperCase();
}`;

it("methodCall", async (t) => {
  await snapshotCase(t, "methodCall", cs`$methodCall()`);
});
