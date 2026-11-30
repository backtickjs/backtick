import { it } from "node:test";
import { cs } from "@backtickjs/core";
import type { Client } from "@backtickjs/core";
declare const { createSignal }: import("@backtickjs/core").ClientModule<typeof import("solid-js")>;
import type { Signal } from "solid-js";
import { snapshotCase } from "../snapshotCase.ts";

const make = (f: Client<(n: number) => Signal<number>>) => cs.lift(0 || (() => (cs.splice((f)))(1)[0]())());

const wrapped = cs.lift(0 || (() => (__cs_n: number) => (cs.splice((createSignal)))(__cs_n + 10))());

const builtinHoleSharing = cs.lift(0 || (() => () => {
  return (cs.splice(make(createSignal))) + (cs.splice(make(wrapped)));
})());

it("builtinHoleSharing", async (t) => {
  await snapshotCase(t, "builtinHoleSharing", cs.lift(0 || (() => (cs.splice((builtinHoleSharing)))())()));
});
