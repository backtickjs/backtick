import { it } from "node:test";
import { prelude } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";

const cs = prelude`
  import { createSignal } from "solid-js";
`;

// An object with storage of its own, made by a client function: a signal holds
// what it is, arrows are what may be done to it, and the object hands them over
// together. Reading is a value, so it stands in a children position; writing is
// an action, so it stands in a handler.
const counter = cs.lift(0 || (() => (__cs_initial: number) => {
  const [__cs_count, __cs_setCount] = __cs_createSignal(__cs_initial);
  return {
    get: () => __cs_count(),
    add: (__cs_n: number) => {
      __cs_setCount(__cs_count() + __cs_n);
    },
  };
})());

const statefulObject = cs.lift(0 || (() => () => {
  const __cs_c = (cs.splice((counter)))(10);
  return (
    <button
      onclick={() => {
        __cs_c.add(5);
      }}
    >
      {__cs_c.get()}
    </button>
  );
})());

it("statefulObject", async (t) => {
  await snapshotCase(t, "statefulObject", cs.lift(0 || (() => (cs.splice((statefulObject)))())()));
});


  import { createSignal as __cs_createSignal } from "solid-js";
