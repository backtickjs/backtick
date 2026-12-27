import { it } from "node:test";
import { cs } from "@backtickjs/core";
import type { Signal } from "solid-js";
import { snapshotCase } from "../snapshotCase.ts";

const Solid = cs.lift(0 || (() => cs.require<typeof import("solid-js")>("solid-js"))());

type Row = {
  readonly id: number;
  readonly label: Signal<string>;
};

// A list whose members carry storage of their own: `build` declares a signal per
// row, and the signal the list reads holds those signals along with the rows.
// A press writes into one row's signal, so only what read it runs again —
// the array is the array it was, and no other row moves.
//
// What a signal starts at is the other half of this: the initial is a call
// here, not data, which is what a signal declared where it is evaluated allows.
const MemberRows = cs.lift(0 || (() => () => {
  const __cs_build = (__cs_from: number) => {
    return Array.from({ length: 3 }, (__cs__, __cs_at) => {
      return {
        id: __cs_from + __cs_at,
        label: (cs.splice((Solid))).createSignal("row " + (__cs_from + __cs_at)),
      };
    });
  };

  const [__cs_held, __cs_setHeld] = (cs.splice((Solid))).createSignal(__cs_build(1));

  return (
    <div>
      <ul class="rows">
        {(void (Solid), (($Solid) => <$Solid.For each={__cs_held()}>
          {(__cs_row: Row) => (
            <li onclick={() => __cs_row.label[1]("pressed")}>{__cs_row.label[0]()}</li>
          )}
        </$Solid.For>)(cs.splice((Solid))))}
      </ul>
    </div>
  );
})());

it("MemberRows", async (t) => {
  await snapshotCase(t, "MemberRows", cs.lift(0 || (() => (($MemberRows) => <$MemberRows />)(cs.splice((MemberRows))))()));
});
