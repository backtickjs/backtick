import { it } from "node:test";
import { prelude } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";

const cs = prelude`
  import { createSignal } from "solid-js";
`;

// Storage a script declares for itself, rather than one a component owns and
// splices in. `createSignal(...)` is an ordinary call of an imported value, and
// the signal is what the call answers with: each time it is evaluated there is
// another signal, which is what lets a script build a row that carries its own.
async function ScriptRows() {
  const build = cs.lift(0 || (() => (__cs_label: string) => {
    return { label: __cs_createSignal(__cs_label) };
  })());

  return cs.lift(0 || (() => (
    <span
      style="font-size: 16px"
      onclick={() => {
        const __cs_row = (cs.splice((build)))("one");
        __cs_row.label[1](__cs_row.label[0]() + " !!!");
      }}
    >
      {(cs.splice((build)))("one").label[0]()}
    </span>
  ))());
}

it("ScriptRows", async (t) => {
  await snapshotCase(t, "ScriptRows", <ScriptRows />);
});


  import { createSignal as __cs_createSignal } from "solid-js";
