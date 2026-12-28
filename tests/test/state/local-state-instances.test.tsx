import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import { userEvent } from "@testing-library/user-event";
import { snapshotCase } from "../snapshotCase.ts";
import { children, drawn, fontSize } from "./dom.ts";

const cs = prelude`
  import { createSignal } from "solid-js";
`;

// State belongs to the component that declares it: two `<$OwnCounter />` are
// two calls of one component, and each declares a signal of its own.
const OwnCounter = cs`() => {
  const [size, setSize] = createSignal(16);
  return (
    <span
      style={"font-size: " + size() + "px"}
      onclick={() => {
        setSize(size() + 1);
      }}
    >
      press
    </span>
  );
}`;

const instances = cs`(
  <div>
    <$OwnCounter />
    <$OwnCounter />
  </div>
)`;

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
