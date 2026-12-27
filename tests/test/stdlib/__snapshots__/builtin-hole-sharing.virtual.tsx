import { it } from "node:test";
import { cs } from "@backtickjs/core";
import type { Client } from "@backtickjs/core";
import type { Signal } from "solid-js";
import { snapshotCase } from "../snapshotCase.ts";

const Solid = cs.lift(0 || (() => cs.require<typeof import("solid-js")>("solid-js"))());

const make = (f: Client<(n: number) => Signal<number>>) => cs.lift(0 || (() => (cs.splice((f)))(1)[0]())());

const wrapped = cs.lift(0 || (() => (__cs_n: number) => (cs.splice((Solid))).createSignal(__cs_n + 10))());

const builtinHoleSharing = cs.lift(0 || (() => () => {
  return (cs.splice(make(cs.lift(0 || (() => (cs.splice((Solid))).createSignal)())))) + (cs.splice(make(wrapped)));
})());

it("builtinHoleSharing", async (t) => {
  await snapshotCase(t, "builtinHoleSharing", cs.lift(0 || (() => (cs.splice((builtinHoleSharing)))())()));
});
