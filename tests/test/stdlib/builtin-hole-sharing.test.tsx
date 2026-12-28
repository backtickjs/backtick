import { it } from "node:test";
import { prelude } from "@backtickjs/core";
import type { Client } from "@backtickjs/core";
import type { Signal } from "solid-js";
import { snapshotCase } from "../snapshotCase.ts";

const cs = prelude`
  import { createSignal } from "solid-js";
`;

const make = (f: Client<(n: number) => Signal<number>>) => cs`$f(1)[0]()`;

const wrapped = cs`(n: number) => createSignal(n + 10)`;

const builtinHoleSharing = cs`() => {
  return ${make(cs`createSignal`)} + ${make(wrapped)};
}`;

it("builtinHoleSharing", async (t) => {
  await snapshotCase(t, "builtinHoleSharing", cs`$builtinHoleSharing()`);
});
