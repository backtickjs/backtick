import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { snapshotCase } from "../snapshotCase.ts";
import { evaluate } from "../evaluate.ts";

const cs = prelude`
  import { createSignal } from "solid-js";
`;

// A drawing read the way Testing Library reads one: by role and by text, with
// a click a user would make.

// `Pressable` is the row that responds as one thing: `View` lays children out
// and `Text` takes a press, and this takes both — so a checkbox and a label are
// one tap target while staying separately styled.
const Row = cs.lift(0 || (() => () => {
  const [__cs_count, __cs_setCount] = __cs_createSignal(0);
  return (
    <button
      id="row"
      style="display: flex; gap: 8px"
      onclick={() => __cs_setCount(__cs_count() + 1)}
    >
      <span style="font-weight: 700">{__cs_count() > 0 ? "☑" : "☐"}</span>
      <span>{"pressed " + __cs_count() + " times"}</span>
    </button>
  );
})());

describe("screen", () => {
  it("increments the counter", async () => {
    render(await evaluate(() => cs.lift(0 || (() => (($Row) => <$Row />)(cs.splice((Row))))())));
    await userEvent.click(screen.getByRole("button", { name: /pressed/ }));
    assert.ok(screen.getByText("pressed 1 times"));
  });

  it("reads a fresh page in each test", async () => {
    render(await evaluate(() => cs.lift(0 || (() => (($Row) => <$Row />)(cs.splice((Row))))())));
    assert.ok(screen.getByText("pressed 0 times"));
  });
});

describe("what each case compiles and bundles to", () => {
  it("Row", async (t) => {
    await snapshotCase(t, "Row", cs.lift(0 || (() => (($Row) => <$Row />)(cs.splice((Row))))()));
  });
});


  import { createSignal as __cs_createSignal } from "solid-js";
