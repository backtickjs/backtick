import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { createSignal } from "solid-js" with { backtick: "client" };
import { snapshotCase } from "../snapshotCase.ts";

// A component whose whole body is client code answers with the script rather
// than a drawing the host made: it declares its own storage and draws from it,
// and there is nothing left for the host to build.
//
// Expanded in value position, which is what admits it: a script that draws
// answers with what it drew, where an action answers with nothing and would
// draw nothing.
const Counter = cs`() => {
  const [n, setN] = $createSignal(2);
  return <em>{n()}</em>;
}`;

async function Panel() {
  return cs`<$Counter />`;
}

it("componentAnswersScript", async (t) => {
  await snapshotCase(
    t,
    "componentAnswersScript",
    cs`<div>{${(<Panel />)}}</div>`,
  );
});
