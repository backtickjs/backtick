import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import { evaluate } from "../evaluate.ts";

const cs = prelude`
  import { createRoot } from "solid-js";
  import { greet, storage } from "app";
`;

// What a client provides beside Solid: a module an app adds, and the names it
// exports, imported the way Solid's own are. `app` is an entry of the import
// map the tests resolve with (`tsxHooks.ts`), as it would be of a page's.

describe("a module an app provides", () => {
  // Reached by a script requiring that specifier.
  it("is what that specifier resolves to", async () => {
    assert.equal(await evaluate(cs`createRoot(() => greet())`), "hello");
  });

  it("holds what the module exports, whatever kind of value that is", async () => {
    // Grouping is done by the value a name holds rather than by a dot in the
    // name: `storage.get(…)` is a member read on a plain object.
    assert.equal(
      await evaluate(cs`createRoot(() => storage.get("greeting"))`),
      "hei",
    );
  });
});
