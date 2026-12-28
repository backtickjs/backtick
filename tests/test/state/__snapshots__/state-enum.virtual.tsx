import { it } from "node:test";
import { prelude } from "@backtickjs/core";
import type { Client } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";

const cs = prelude`
  import { createSignal } from "solid-js";
`;

// A signal holding an enum, handed to a function whose parameter is that enum.
//
// The member is spliced as itself and the signal holds `Color` rather than
// `Color.Red`, so the other member is a value it takes. What a splice hands
// over keeps the width the host gave it: `cs.splice` reads it back unbound, and
// the binding it lands in decides the width the way TypeScript decides every
// other one — a member to its enum, as a `let` would.
enum Color {
  Red = 0,
  Blue = 1,
}

const colorName: Client<(c: Color) => string> = cs.lift(0 || (() => (__cs_c: Color) => {
  return __cs_c === (cs.splice(Color.Blue)) ? "blue" : "red";
})());

const Swatch = cs.lift(0 || (() => () => {
  const [__cs_held, __cs_setHeld] = __cs_createSignal((cs.splice(Color.Red)));
  return (
    <span onclick={() => __cs_setHeld((cs.splice(Color.Blue)))}>{(cs.splice((colorName)))(__cs_held())}</span>
  );
})());

it("Swatch", async (t) => {
  await snapshotCase(t, "Swatch", cs.lift(0 || (() => (($Swatch) => <$Swatch />)(cs.splice((Swatch))))()));
});


  import { createSignal as __cs_createSignal } from "solid-js";
