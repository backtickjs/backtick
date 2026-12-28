import { it } from "node:test";
import { prelude } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";

const cs = prelude`
  import { createSignal } from "solid-js";
`;

// What a signal holds is the initial widened, so a second value of the same
// kind goes in after it. Each write is the assertion — every one is an error
// the moment `createSignal` reads its initial narrowly.
//
// A function is the one initial that does not widen on its own: what an arrow
// answers with widens only against a contextual type. Written out, the type
// argument is the contextual type — `createSignal<() => number>` holds a
// function answering with any number rather than only the one it was built
// from. Solid's setter calls a function it is handed, so storing one wraps it.
//
// `Stepper` covers a number, and `Swatch` a numeric enum handed to a function
// typed as it.
enum Tone {
  Warm = "warm",
  Cool = "cool",
}

const Widened = cs.lift(0 || (() => () => {
  const [__cs_flag, __cs_setFlag] = __cs_createSignal(true);
  const [__cs_tone, __cs_setTone] = __cs_createSignal((cs.splice(Tone.Warm)));
  const [__cs_step, __cs_setStep] = __cs_createSignal<() => number>(() => 0);
  return (
    <span
      onclick={() => {
        __cs_setFlag(false);
        __cs_setTone((cs.splice(Tone.Cool)));
        __cs_setStep(() => () => 1);
      }}
    >
      {__cs_flag() + " " + __cs_tone() + " " + __cs_step()()}
    </span>
  );
})());

it("Widened", async (t) => {
  await snapshotCase(t, "Widened", cs.lift(0 || (() => (($Widened) => <$Widened />)(cs.splice((Widened))))()));
});


  import { createSignal as __cs_createSignal } from "solid-js";
