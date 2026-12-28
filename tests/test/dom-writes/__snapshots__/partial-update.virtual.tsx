import assert from "node:assert/strict";
import { it } from "node:test";
import { prelude } from "@backtickjs/core";
import type { Signal } from "solid-js";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { watchWrites } from "./writes.ts";
import { evaluate } from "../evaluate.ts";

const cs = prelude`
  import { For, createSignal } from "solid-js";
`;

// js-framework-benchmark's "partial update": every other row's label grows,
// and each label is a signal of its own. Writing one is a write to that row's
// text, and nothing else: no row is rebuilt, and no other row hears of it.
const Labels = cs.lift(0 || (() => () => {
  const __cs_rows = [1, 2, 3, 4].map((__cs_id: number) => ({
    id: __cs_id,
    label: __cs_createSignal("row " + __cs_id),
  }));
  const __cs_update = () => {
    for (let __cs_index = 0; __cs_index < __cs_rows.length; __cs_index = __cs_index + 2) {
      const __cs_label = __cs_rows[__cs_index].label;
      __cs_label[1](__cs_label[0]() + " !!!");
    }
  };
  return (
    <div>
      <button onclick={__cs_update}>update</button>
      <table>
        <tbody>
          <__cs_For each={__cs_rows}>
            {(__cs_row: { id: number; label: Signal<string> }) => (
              <tr id={"row-" + __cs_row.id}>
                <td>{__cs_row.label[0]()}</td>
              </tr>
            )}
          </__cs_For>
        </tbody>
      </table>
    </div>
  );
})());

it("a label written changes that label's text and nothing else", async () => {
  const { container } = render(await evaluate(() => cs.lift(0 || (() => (($Labels) => <$Labels />)(cs.splice((Labels))))())));
  const written = watchWrites(container);
  await userEvent.click(screen.getByRole("button", { name: "update" }));
  assert.deepEqual(written(), [
    'text: "row 1" → "row 1 !!!"',
    'text: "row 3" → "row 3 !!!"',
  ]);
});


  import { For as __cs_For, createSignal as __cs_createSignal } from "solid-js";
