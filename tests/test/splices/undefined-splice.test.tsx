import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { build } from "@backtickjs/bundler";
import { evaluate } from "../evaluate.ts";

const Solid = cs`require("solid-js")`;

// A spliced `undefined` crosses as itself, written `undefined`: alone, as an
// object's member, its key kept, and as an array's element.
describe("a spliced undefined", () => {
  it("arrives as undefined", async () => {
    const nothing: number | undefined = undefined;
    assert.equal(
      await evaluate(cs`$Solid.createRoot(() => $nothing)`),
      undefined,
    );
  });

  it("keeps its key in an object", async () => {
    const data = { missing: undefined, kept: 1 };
    const arrived = await evaluate(cs`$Solid.createRoot(() => $data)`);
    assert.deepEqual(arrived, { missing: undefined, kept: 1 });
    assert.ok("missing" in (arrived as object));
  });

  it("stays undefined in an array", async () => {
    const data = [1, undefined, 3];
    assert.deepEqual(await evaluate(cs`$Solid.createRoot(() => $data)`), [
      1,
      undefined,
      3,
    ]);
  });

  it("is written as `undefined`", async () => {
    const { code } = await build({
      input: cs`${[undefined]}`,
      modules: {},
    });
    assert.match(code, /\[undefined\]/);
  });
});
