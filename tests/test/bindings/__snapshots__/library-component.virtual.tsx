import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { evaluate } from "../evaluate.ts";
import { snapshotCase } from "../snapshotCase.ts";

const Solid = cs.lift(0 || (() => cs.require<typeof import("solid-js")>("solid-js"))());
const Acme = cs.lift(0 || (() => cs.require<typeof import("acme-ui")>("acme-ui"))());

// In a script, the library's component as the library types it: a handler, a
// slot taking script JSX, and children.
const Counter = cs.lift(0 || (() => () => {
  const [__cs_count, __cs_setCount] = (cs.splice((Solid))).createSignal(0);
  return (
    (void (Acme), (($Acme) => <$Acme.Button
      variant="primary"
      icon={<b>+</b>}
      onClick={() => __cs_setCount(__cs_count() + 1)}
    >
      <span>{"Pressed " + __cs_count() + " times"}</span>
    </$Acme.Button>)(cs.splice((Acme))))
  );
})());

// A prop the library doesn't take a value for, caught as Solid would.
export const wrongVariant = cs.lift(0 || (() => (
  // @ts-expect-error: Type '"large"' is not assignable to type '"primary" | "ghost"'.
  (void (Acme), (($Acme) => <$Acme.Button variant="large" onClick={() => {}}>
    Save
  </$Acme.Button>)(cs.splice((Acme))))
))());

// A component the library doesn't export, caught at its name.
export const missing = cs.lift(0 || (() => (
  // @ts-expect-error: Property 'Link' does not exist on type 'typeof import("acme-ui")'.
  (($Acme) => <$Acme.Link />)(cs.splice((Acme)))
))());

it("libraryComponent", async (t) => {
  await snapshotCase(t, "libraryComponent", cs.lift(0 || (() => (($Counter) => <$Counter />)(cs.splice((Counter))))()));
});

describe("a library component in a script", () => {
  it("draws its slot and children, and calls the handler", async () => {
    render(await evaluate(() => cs.lift(0 || (() => (($Counter) => <$Counter />)(cs.splice((Counter))))())));
    const button = screen.getByRole("button");
    assert.equal(button.className, "primary");
    assert.equal(button.querySelector("b")?.textContent, "+");
    assert.ok(screen.getByText("Pressed 0 times"));
    await userEvent.click(button);
    assert.ok(screen.getByText("Pressed 1 times"));
  });
});
