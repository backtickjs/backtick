import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import { evaluate } from "../evaluate.ts";

const cs = prelude`
  import { createRoot } from "solid-js";
`;

// A script may bind `undefined`, as a JavaScript function may: in its scope the
// name is that binding, and outside it `undefined` is the value it always is.
describe("a script's own `undefined`", () => {
  it("is what it was bound to, in its scope", async () => {
    assert.equal(
      await evaluate(
        cs.lift(0 || (() => __cs_createRoot(() => {
          const __cs_undefined = 1;
          return __cs_undefined;
        }))()),
      ),
      1,
    );
    assert.equal(
      await evaluate(
        cs.lift(0 || (() => __cs_createRoot(() => ((__cs_undefined: number) => __cs_undefined + 1)(2)))()),
      ),
      3,
    );
  });

  it("leaves `undefined` the value outside it", async () => {
    assert.equal(
      await evaluate(
        cs.lift(0 || (() => __cs_createRoot(() => {
          {
            const __cs_undefined = 1;
          }
          return undefined;
        }))()),
      ),
      undefined,
    );
  });
});


  import { createRoot as __cs_createRoot } from "solid-js";
