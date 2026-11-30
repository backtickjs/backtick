import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
declare const { createRoot }: import("@backtickjs/core").ClientModule<typeof import("solid-js")>;
import { evaluate } from "../evaluate.ts";
import { snapshotCase } from "../snapshotCase.ts";

// A server component spliced into a script: the script is one value, so the
// component runs once however many places read the value.
let runs = 0;

async function Default() {
  runs = runs + 1;
  return cs.lift(0 || (() => "default")());
}

const theme = cs.lift(0 || (() => ({ fallback: (cs.splice((<Default />))) }))());
const twice = cs.lift(0 || (() => [(cs.splice((theme))), (cs.splice((theme)))])());

describe("a server component in a script", () => {
  it("runs once for the bundle", async () => {
    runs = 0;
    const pair = (await evaluate(cs.lift(0 || (() => (cs.splice((createRoot)))(() => (cs.splice((twice)))))()))) as unknown as [
      { fallback: string },
      { fallback: string },
    ];
    assert.equal(runs, 1);
    assert.equal(pair[0], pair[1]);
    assert.equal(pair[0].fallback, "default");
  });
});

it("expanded", async (t) => {
  await snapshotCase(t, "expanded", twice);
});
