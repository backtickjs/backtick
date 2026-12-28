import assert from "node:assert/strict";
import { it } from "node:test";
import { type Client, prelude } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { evaluate } from "../evaluate.ts";

const cs = prelude`
  import { createSignal } from "solid-js";
`;

// A prop built from the parent's signal, read twice by the server component
// it's handed to. In Solid, a prop is a getter, so each read runs its
// expression again and builds a new object.
// `react-native-client/prop-read-twice.test.ts` is the same in React, where a
// prop is a value.
async function Compare({ value }: { value: Client<{ count: number }> }) {
  return cs.lift(0 || (() => <p>{(cs.splice((value))) === (cs.splice((value))) ? "same" : "different"}</p>)());
}

const Parent = cs.lift(0 || (() => () => {
  const [__cs_count] = __cs_createSignal(0);
  return <div>{(cs.splice((<Compare value={cs.lift(0 || (() => ({ count: __cs_count() }))())} />)))}</div>;
})());

it("a prop read twice is evaluated twice", async () => {
  render(await evaluate(() => cs.lift(0 || (() => (($Parent) => <$Parent />)(cs.splice((Parent))))())));
  assert.ok(screen.getByText("different"));
});


  import { createSignal as __cs_createSignal } from "solid-js";
