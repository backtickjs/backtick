import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
declare const { createSignal }: import("@backtickjs/core").ClientModule<typeof import("solid-js")>;
import { userEvent } from "@testing-library/user-event";
import { snapshotCase } from "../snapshotCase.ts";
import { children, drawn, fontSize } from "./dom.ts";

// State belongs to the component that declares it: two `<$OwnCounter />` are
// two calls of one component, and each declares a signal of its own.
const OwnCounter = cs.lift(0 || (() => () => {
  const [__cs_size, __cs_setSize] = (cs.splice((createSignal)))(16);
  return (
    <span
      style={"font-size: " + __cs_size() + "px"}
      onclick={() => {
        __cs_setSize(__cs_size() + 1);
      }}
    >
      press
    </span>
  );
})());

const instances = cs.lift(0 || (() => (
  <div>
    {(($OwnCounter) => <$OwnCounter />)(cs.splice((OwnCounter)))}
    {(($OwnCounter) => <$OwnCounter />)(cs.splice((OwnCounter)))}
  </div>
))());

describe("local state", () => {
  it("two invocations of one component hold independent signals", async () => {
    const view = await drawn(instances);
    const [first, second] = children(view);
    assert.ok(first !== undefined && second !== undefined);
    assert.equal(fontSize(first), 16);
    assert.equal(fontSize(second), 16);
    await userEvent.click(first);
    assert.equal(fontSize(first), 17);
    assert.equal(fontSize(second), 16);
  });
});

it("instances", async (t) => {
  await snapshotCase(t, "instances", instances);
});
