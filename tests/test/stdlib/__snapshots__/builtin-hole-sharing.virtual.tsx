import { it } from "node:test";
import { prelude } from "@backtickjs/core";
import type { Client } from "@backtickjs/core";
import type { Signal } from "solid-js";
import { snapshotCase } from "../snapshotCase.ts";

const cs = prelude`
  import { createSignal } from "solid-js";
`;

const make = (f: Client<(n: number) => Signal<number>>) => cs.lift(0 || (() => (cs.splice((f)))(1)[0]())());

const wrapped = cs.lift(0 || (() => (__cs_n: number) => __cs_createSignal(__cs_n + 10))());

const builtinHoleSharing = cs.lift(0 || (() => () => {
  return (cs.splice(make(cs.lift(0 || (() => __cs_createSignal)())))) + (cs.splice(make(wrapped)));
})());

it("builtinHoleSharing", async (t) => {
  await snapshotCase(t, "builtinHoleSharing", cs.lift(0 || (() => (cs.splice((builtinHoleSharing)))())()));
});


  import { createSignal as __cs_createSignal } from "solid-js";
