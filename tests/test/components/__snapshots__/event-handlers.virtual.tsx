import { it } from "node:test";
import { cs } from "@backtickjs/core";
declare const { createSignal }: import("@backtickjs/core").ClientModule<typeof import("solid-js")>;
import { snapshotCase } from "../snapshotCase.ts";

// A handler is handed what the DOM hands it, and which event that is comes
// from the DOM: `click` is a `PointerEvent`, `input` an `InputEvent`.
//
// `currentTarget` is the element the handler is on rather than the DOM's
// opaque `EventTarget`, which is what makes reading a field's value sayable —
// the DOM expects a cast there, and this language has none.
it("eventHandlers", async (t) => {
  await snapshotCase(
    t,
    "eventHandlers",
    cs.lift((() => (() => {
      const [__cs_said, __cs_setSaid] = (cs.splice((createSignal)))("");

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
    })())()),
  );
});
