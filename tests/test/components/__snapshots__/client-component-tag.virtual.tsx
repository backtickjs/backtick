import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { evaluate } from "../evaluate.ts";
import { snapshotCase } from "../snapshotCase.ts";

const Solid = cs.lift(0 || (() => cs.require<typeof import("solid-js")>("solid-js"))());

// A client component defined on the host as a script, and used as a tag in
// another: typed by its own signature, and drawn by the client.
const Badge = cs.lift(0 || (() => (__cs_props: { n: number }) => <b>{"badge " + __cs_props.n}</b>)());

const Badges = cs.lift(0 || (() => () => {
  const [__cs_scale, __cs_setScale] = (cs.splice((Solid))).createSignal(1);
  return (
    <div>
      {(void (Solid), (($Solid) => <$Solid.For each={[1, 2]}>{(__cs_n) => (($Badge) => <$Badge n={__cs_n * __cs_scale()} />)(cs.splice((Badge)))}</$Solid.For>)(cs.splice((Solid))))}
      <button onclick={() => __cs_setScale(__cs_scale() * 2)}>double</button>
    </div>
  );
})());

it("clientComponentTag", async (t) => {
  await snapshotCase(t, "clientComponentTag", cs.lift(0 || (() => (($Badges) => <$Badges />)(cs.splice((Badges))))()));
});

describe("a client component defined as a script", () => {
  it("is drawn as a tag, with what the script hands it", async () => {
    render(await evaluate(() => cs.lift(0 || (() => (($Badges) => <$Badges />)(cs.splice((Badges))))())));
    assert.ok(screen.getByText("badge 1"));
    assert.ok(screen.getByText("badge 2"));
    await userEvent.click(screen.getByText("double"));
    assert.ok(screen.getByText("badge 2"));
    assert.ok(screen.getByText("badge 4"));
  });
});
