import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { evaluate } from "../evaluate.ts";

const Solid = cs.lift(0 || (() => cs.require<typeof import("solid-js")>("solid-js"))());

// What a client provides beside Solid: a module an app adds, and the names it
// exports, required the way Solid's own are. `app` is an entry of the import
// map the tests resolve with (`tsxHooks.ts`), as it would be of a page's.
const greet = cs.lift(0 || (() => cs.require<typeof import("app")>("app").greet)());
const storage = cs.lift(0 || (() => cs.require<typeof import("app")>("app").storage)());

describe("a module an app provides", () => {
  // Reached by a script requiring that specifier.
  it("is what that specifier resolves to", async () => {
    assert.equal(
      await evaluate(cs.lift(0 || (() => (cs.splice((Solid))).createRoot(() => (cs.splice((greet)))()))())),
      "hello",
    );
  });

  it("holds what the module exports, whatever kind of value that is", async () => {
    // Grouping is done by the value a name holds rather than by a dot in the
    // name: `$storage.get(…)` is a member read on a plain object.
    assert.equal(
      await evaluate(cs.lift(0 || (() => (cs.splice((Solid))).createRoot(() => (cs.splice((storage))).get("greeting")))())),
      "hei",
    );
  });
});
