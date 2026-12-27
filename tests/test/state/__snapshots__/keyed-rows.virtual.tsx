import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { userEvent } from "@testing-library/user-event";
import { snapshotCase } from "../snapshotCase.ts";
import { children, drawn, text } from "./dom.ts";

const Solid = cs.lift(0 || (() => cs.require<typeof import("solid-js")>("solid-js"))());

// A keyed list driven by a signal. Every write hands back a new array of new
// rows, so nothing about the list is the object it was — the keys are the only
// thing saying which row is which.
const SwappableRows = cs.lift(0 || (() => () => {
  const [__cs_ids, __cs_setIds] = (cs.splice((Solid))).createSignal<number[]>([1, 2, 3]);
  const __cs_swap = () => {
    const __cs_held = __cs_ids();
    __cs_setIds(__cs_held.with(0, __cs_held[2]).with(2, __cs_held[0]));
  };
  const __cs_drop = () => {
    __cs_setIds(__cs_ids().filter((__cs_id) => __cs_id !== 2));
  };
  return (
    <div>
      <span onclick={__cs_swap}>swap</span>
      <span onclick={__cs_drop}>drop</span>
      <div>
        {(void (Solid), (($Solid) => <$Solid.For each={__cs_ids()}>
          {(__cs_id: number) => <span>{"row " + __cs_id}</span>}
        </$Solid.For>)(cs.splice((Solid))))}
      </div>
    </div>
  );
})());

describe("local state", () => {
  // A list is declared, so the client walks the array itself and a member is
  // named by its own identity. What that has to buy is node identity: a row
  // that moved is the node it was, and a row that went took its own node with
  // it — neither is anything a snapshot of the drawn markup can see, so both
  // are asserted on the nodes these hold across the write.
  it("a reordered list moves the rows it already built", async () => {
    const view = await drawn(cs.lift(0 || (() => (($SwappableRows) => <$SwappableRows />)(cs.splice((SwappableRows))))()));
    const [swap, , list] = children(view);
    assert.ok(swap !== undefined && list !== undefined);
    assert.deepEqual([...list.children].map(text), ["row 1", "row 2", "row 3"]);
    const [first, , third] = [...list.children];
    await userEvent.click(swap);
    assert.deepEqual([...list.children].map(text), ["row 3", "row 2", "row 1"]);
    // The two that swapped are the nodes they were, at each other's places.
    assert.equal([...list.children][0], third);
    assert.equal([...list.children][2], first);
  });

  it("a list a row was dropped from draws the rest", async () => {
    const view = await drawn(cs.lift(0 || (() => (($SwappableRows) => <$SwappableRows />)(cs.splice((SwappableRows))))()));
    const [, drop, list] = children(view);
    assert.ok(drop !== undefined && list !== undefined);
    const [first, , third] = [...list.children];
    await userEvent.click(drop);
    assert.deepEqual([...list.children].map(text), ["row 1", "row 3"]);
    // Only the row that went was touched; the rest kept their nodes.
    assert.deepEqual([...list.children], [first, third]);
  });
});

it("SwappableRows", async (t) => {
  await snapshotCase(t, "SwappableRows", cs.lift(0 || (() => (($SwappableRows) => <$SwappableRows />)(cs.splice((SwappableRows))))()));
});
