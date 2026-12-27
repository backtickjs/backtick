import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { evaluate } from "../evaluate.ts";
import { snapshotCase } from "../snapshotCase.ts";

const Solid = cs`require("solid-js")`;

// A client component defined on the host as a script, and used as a tag in
// another: typed by its own signature, and drawn by the client.
const Badge = cs`(props: { n: number }) => <b>{"badge " + props.n}</b>`;

const Badges = cs`() => {
  const [scale, setScale] = $Solid.createSignal(1);
  return (
    <div>
      <$Solid.For each={[1, 2]}>{(n) => <$Badge n={n * scale()} />}</$Solid.For>
      <button onclick={() => setScale(scale() * 2)}>double</button>
    </div>
  );
}`;

it("clientComponentTag", async (t) => {
  await snapshotCase(t, "clientComponentTag", cs`<$Badges />`);
});

describe("a client component defined as a script", () => {
  it("is drawn as a tag, with what the script hands it", async () => {
    render(await evaluate(() => cs`<$Badges />`));
    assert.ok(screen.getByText("badge 1"));
    assert.ok(screen.getByText("badge 2"));
    await userEvent.click(screen.getByText("double"));
    assert.ok(screen.getByText("badge 2"));
    assert.ok(screen.getByText("badge 4"));
  });
});
