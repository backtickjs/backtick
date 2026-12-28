import { it } from "node:test";
import { prelude } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";

const cs = prelude`
  import { createSignal } from "solid-js";
`;

// An object with storage of its own, made by a client function: a signal holds
// what it is, arrows are what may be done to it, and the object hands them over
// together. Reading is a value, so it stands in a children position; writing is
// an action, so it stands in a handler.
const counter = cs`(initial: number) => {
  const [count, setCount] = createSignal(initial);
  return {
    get: () => count(),
    add: (n: number) => {
      setCount(count() + n);
    },
  };
}`;

const statefulObject = cs`() => {
  const c = $counter(10);
  return (
    <button
      onclick={() => {
        c.add(5);
      }}
    >
      {c.get()}
    </button>
  );
}`;

it("statefulObject", async (t) => {
  await snapshotCase(t, "statefulObject", cs`$statefulObject()`);
});
