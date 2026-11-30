import { it } from "node:test";
import { cs } from "@backtickjs/core";
declare const { createSignal }: import("@backtickjs/core").ClientModule<typeof import("solid-js")>;
import { snapshotCase } from "../snapshotCase.ts";

// A component whose whole body is client code answers with the script rather
// than a drawing the host made: it declares its own storage and draws from it,
// and there is nothing left for the host to build.
//
// Expanded in value position, which is what admits it: a script that draws
// answers with what it drew, where an action answers with nothing and would
// draw nothing.
const Counter = cs.lift(0 || (() => () => {
  const [__cs_n, __cs_setN] = (cs.splice((createSignal)))(2);
  return <em>{__cs_n()}</em>;
})());

async function Panel() {
  return cs.lift(0 || (() => (($Counter) => <$Counter />)(cs.splice((Counter))))());
}

it("componentAnswersScript", async (t) => {
  await snapshotCase(
    t,
    "componentAnswersScript",
    cs.lift(0 || (() => <div>{(cs.splice((<Panel />)))}</div>)()),
  );
});
