import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import type { Spliceable } from "@backtickjs/core";
import { evaluate } from "../evaluate.ts";

const cs = prelude`
  import { createRoot } from "solid-js";
`;

// What `a[k]` does with a key of another type: what JavaScript does.
describe("a read by key", () => {
  it("reads a key of another type as JavaScript does", async () => {
    assert.equal(await evaluate(cs.lift(0 || (() => __cs_createRoot(() => [5, 31, 7]["0"]))())), 5);
    assert.equal(await evaluate(cs.lift(0 || (() => __cs_createRoot(() => "abc"["0"]))())), "a");
    assert.equal(
      // @ts-expect-error: an object's type names its keys
      await evaluate(cs.lift(0 || (() => __cs_createRoot(() => ({ x: 1 })[0]))())),
      undefined,
    );
    assert.equal(
      await evaluate(cs.lift(0 || (() => __cs_createRoot(() => (7 as unknown as number[])[0]))())),
      undefined,
    );
  });

  // A well-typed key that finds nothing is absent, not an error.
  it("answers `undefined` for a well-typed key that finds nothing", async () => {
    const reads: Spliceable[] = [
      cs.lift(0 || (() => [5, 31, 7][9])()),
      cs.lift(0 || (() => [5, 31, 7][1.5])()),
      cs.lift(0 || (() => [5, 31, 7][-1])()),
      cs.lift(0 || (() => (({ x: 1 }) as { [key: string]: number })["y"])()),
      cs.lift(0 || (() => "abc"[9])()),
    ];
    for (const value of reads) {
      assert.equal(await evaluate(cs.lift(0 || (() => __cs_createRoot(() => (cs.splice((value)))))())), undefined);
    }
  });
});


  import { createRoot as __cs_createRoot } from "solid-js";
