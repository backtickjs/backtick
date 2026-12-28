import { it } from "node:test";
import { prelude } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";

const cs = prelude`
  import { For, createSignal } from "solid-js";
`;

// A type the host declared, named from inside a script: as a type argument, as
// a parameter annotation, and as what a `let` was said to hold.
//
// Every one of them is the script's own text carried into the virtual code
// unchanged, and every one is mapped to itself. Without that the text is
// swallowed by the mapping around it, whose generated span and source span are
// different lengths — so no position inside reads back, and everything an
// editor answers about a position is answered about nothing. `Row` losing its
// colour is what that looks like; go-to-definition landing nowhere is the same
// bug wearing another hat.
type Row = { id: number; label: string };

const Rows = cs.lift(0 || (() => () => {
  const [__cs_rows, __cs_setRows] = __cs_createSignal<Row[]>([]);
  const __cs_add = (__cs_row: Row) => {
    __cs_setRows([__cs_row]);
  };
  const __cs_label = (__cs_row: Row) => {
    return __cs_row.label;
  };
  return (
    <div>
      <span onclick={() => __cs_add({ id: 1, label: "one" })}>add</span>
      <div>
        <__cs_For each={__cs_rows()}>{(__cs_row: Row) => <span>{__cs_label(__cs_row)}</span>}</__cs_For>
      </div>
    </div>
  );
})());

it("Rows", async (t) => {
  await snapshotCase(t, "Rows", cs.lift(0 || (() => (($Rows) => <$Rows />)(cs.splice((Rows))))()));
});


  import { For as __cs_For, createSignal as __cs_createSignal } from "solid-js";
