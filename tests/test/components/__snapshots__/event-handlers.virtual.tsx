import { it } from "node:test";
import { prelude } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";

const cs = prelude`
  import { createSignal } from "solid-js";
`;

// A handler is handed what the DOM hands it, and which event that is comes
// from the DOM: `click` is a `PointerEvent`, `input` an `InputEvent`.
//
// `currentTarget` is the element the handler is on rather than the DOM's
// opaque `EventTarget`, which is what makes reading a field's value sayable —
// the DOM expects a cast there, and this language has none.
const eventHandlers = cs.lift(0 || (() => () => {
  const [__cs_said, __cs_setSaid] = __cs_createSignal("");

  return (
    <form
      onsubmit={(__cs_event) => {
        __cs_event.preventDefault();
        __cs_setSaid(__cs_event.type + " " + __cs_event.cancelable);
      }}
    >
      <textarea oninput={(__cs_event) => __cs_setSaid(__cs_event.currentTarget.value)} />
      <input oninput={(__cs_event) => __cs_setSaid(__cs_event.currentTarget.value)} />
      <button
        onclick={(__cs_event) =>
          __cs_setSaid(__cs_event.clientX + " " + __cs_event.currentTarget.tagName)
        }
      >
        {__cs_said()}
      </button>
    </form>
  );
})());

it("eventHandlers", async (t) => {
  await snapshotCase(t, "eventHandlers", cs.lift(0 || (() => (cs.splice((eventHandlers)))())()));
});


  import { createSignal as __cs_createSignal } from "solid-js";
