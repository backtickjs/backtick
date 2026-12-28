import { it } from "node:test";
import { prelude } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";

const cs = prelude`
  import { createSignal } from "solid-js";
`;

// `typeof` answers JavaScript's names, since TypeScript narrows by them: every
// kind of value a script can hold, a host's own value among them.
const typeofTable = cs`() => {
  const count = createSignal(0);
  return [
    typeof undefined,
    typeof null,
    typeof true,
    typeof 1,
    typeof "a",
    typeof [1],
    typeof { a: 1 },
    typeof ((n: number) => n),
    typeof Math.floor,
    typeof count,
  ];
}`;

it("typeofTable", async (t) => {
  await snapshotCase(t, "typeofTable", cs`$typeofTable()`);
});

// And narrows: a string's length, or a number doubled.
const typeofNarrows = cs`() => {
  const measure = (v: string | number) =>
    typeof v === "string" ? v.length : v * 2;
  return [measure("abc"), measure(4)];
}`;

it("typeofNarrows", async (t) => {
  await snapshotCase(t, "typeofNarrows", cs`$typeofNarrows()`);
});
