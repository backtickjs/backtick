import { it } from "node:test";
import { cs } from "@backtickjs/core";
import type { Client } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";

// Handlers — action arrows — are values: an object carries them, and
// storing one is not calling it.
const beep: Client<() => void> = cs.lift(0 || (() => () => {
  let __cs_n = 0;
  __cs_n = 1;
})());

const onTap: Client<(id: number) => void> = cs.lift(0 || (() => (__cs_id: number) => {
  (cs.splice((beep)))();
})());

const handlerObject = cs.lift(0 || (() => () => {
  const __cs_handlers = {
    tap: (cs.splice((onTap))),
    hold: (cs.splice((onTap))),
  };
  return __cs_handlers;
})());

it("handlerObject", async (t) => {
  await snapshotCase(t, "handlerObject", cs.lift(0 || (() => (cs.splice((handlerObject)))())()));
});
