import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import { evaluate } from "../evaluate.ts";
import { snapshotCase } from "../snapshotCase.ts";

const cs = prelude`
  import { createRoot } from "solid-js";
  import { geometry } from "app";
`;

// A class reached through a member of a spliced value, as `Animated.Value`
// is. `new` takes the member, not the splice: the splice reads as one value.

const diameter = cs.lift(0 || (() => __cs_createRoot(() => new __cs_geometry.Circle(2).diameter))());

it("constructedMember", async (t) => {
  await snapshotCase(t, "constructedMember", diameter);
});

describe("a class constructed through a spliced value's member", () => {
  it("is constructed on the client", async () => {
    assert.equal(await evaluate(diameter), 4);
  });
});


  import { createRoot as __cs_createRoot } from "solid-js";
  import { geometry as __cs_geometry } from "app";
