import { it } from "node:test";
import { cs } from "@backtickjs/core";
import type { Client } from "@backtickjs/core";
import type { Signal } from "solid-js";
import { snapshotCase } from "../snapshotCase.ts";

const Solid = cs`require("solid-js")`;

const make = (f: Client<(n: number) => Signal<number>>) => cs`$f(1)[0]()`;

const wrapped = cs`(n: number) => $Solid.createSignal(n + 10)`;

const builtinHoleSharing = cs`() => {
  return ${make(cs`$Solid.createSignal`)} + ${make(wrapped)};
}`;

it("builtinHoleSharing", async (t) => {
  await snapshotCase(t, "builtinHoleSharing", cs`$builtinHoleSharing()`);
});
