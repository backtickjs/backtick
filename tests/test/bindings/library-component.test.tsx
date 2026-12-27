import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { evaluate } from "../evaluate.ts";
import { snapshotCase } from "../snapshotCase.ts";

const Solid = cs`require("solid-js")`;
const Acme = cs`require("acme-ui")`;

// In a script, the library's component as the library types it: a handler, a
// slot taking script JSX, and children.
const Counter = cs`() => {
  const [count, setCount] = $Solid.createSignal(0);
  return (
    <$Acme.Button
      variant="primary"
      icon={<b>+</b>}
      onClick={() => setCount(count() + 1)}
    >
      <span>{"Pressed " + count() + " times"}</span>
    </$Acme.Button>
  );
}`;

// A prop the library doesn't take a value for, caught as Solid would.
export const wrongVariant = cs`(
  // @ts-expect-error: Type '"large"' is not assignable to type '"primary" | "ghost"'.
  <$Acme.Button variant="large" onClick={() => {}}>
    Save
  </$Acme.Button>
)`;

// A component the library doesn't export, caught at its name.
export const missing = cs`(
  // @ts-expect-error: Property 'Link' does not exist on type 'typeof import("acme-ui")'.
  <$Acme.Link />
)`;

it("libraryComponent", async (t) => {
  await snapshotCase(t, "libraryComponent", cs`<$Counter />`);
});

describe("a library component in a script", () => {
  it("draws its slot and children, and calls the handler", async () => {
    render(await evaluate(() => cs`<$Counter />`));
    const button = screen.getByRole("button");
    assert.equal(button.className, "primary");
    assert.equal(button.querySelector("b")?.textContent, "+");
    assert.ok(screen.getByText("Pressed 0 times"));
    await userEvent.click(button);
    assert.ok(screen.getByText("Pressed 1 times"));
  });
});
