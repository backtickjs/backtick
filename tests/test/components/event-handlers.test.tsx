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
const eventHandlers = cs`() => {
  const [said, setSaid] = createSignal("");

  return (
    <form
      onsubmit={(event) => {
        event.preventDefault();
        setSaid(event.type + " " + event.cancelable);
      }}
    >
      <textarea oninput={(event) => setSaid(event.currentTarget.value)} />
      <input oninput={(event) => setSaid(event.currentTarget.value)} />
      <button
        onclick={(event) =>
          setSaid(event.clientX + " " + event.currentTarget.tagName)
        }
      >
        {said()}
      </button>
    </form>
  );
}`;

it("eventHandlers", async (t) => {
  await snapshotCase(t, "eventHandlers", cs`$eventHandlers()`);
});
