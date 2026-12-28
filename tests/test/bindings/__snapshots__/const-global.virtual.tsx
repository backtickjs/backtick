import assert from "node:assert/strict";
import { it } from "node:test";
import { prelude } from "@backtickjs/core";
import { evaluate } from "../evaluate.ts";

const cs = prelude`
  import { createRoot } from "solid-js";
`;

// A global the project declares with `const`, as React Native declares
// `__DEV__`: no property of `typeof globalThis`, so a script reads it by its
// bare name, as the host would.
declare global {
  const CLIENT_FLAG: boolean;
}
Object.assign(globalThis, { CLIENT_FLAG: true });

// A host binding of the same name hides the global only where it is in scope.
export function elsewhere(CLIENT_FLAG: string): string {
  return CLIENT_FLAG;
}

it("reads a global the project declares with const", async () => {
  assert.equal(await evaluate(cs.lift(0 || (() => __cs_createRoot(() => CLIENT_FLAG))())), true);
});


  import { createRoot as __cs_createRoot } from "solid-js";
