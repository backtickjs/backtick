import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { snapshotCase } from "../snapshotCase.ts";
import { settled } from "./dom.ts";
import { evaluate } from "../evaluate.ts";

const Solid = cs.lift(0 || (() => cs.require<typeof import("solid-js")>("solid-js"))());

// The same claim as `evaluateBuildsOnce`, with no bundle in it.
//
// A component is built once, however what it drew changes afterwards. `<For />`
// answers with a way of asking, the way a drawn bundle does, so if the fault
// were the drawn bundle's this would be untouched — and it is not.
//
// `asked` is the page's, so it survives a rebuild and counts them, and it ends
// one: once it stops saying yes, nothing is written and nothing runs again.
const answerItems = ["one", "two"];

const WaitingList = cs.lift(0 || (() => (__cs_props: { more: () => boolean }) => {
  const [__cs_items, __cs_setItems] = (cs.splice((Solid))).createSignal<string[]>([]);

  const __cs_started = window.setTimeout(() => {
    if (__cs_props.more()) {
      __cs_setItems((cs.splice((answerItems))));
    }
  }, 0);

  return (
    (void (Solid), (($Solid) => <$Solid.For each={__cs_items()}>{(__cs_item: string) => <em>{__cs_item}</em>}</$Solid.For>)(cs.splice((Solid))))
  );
})());

const ForBuildsOnce = cs.lift(0 || (() => () => {
  const [__cs_asked, __cs_setAsked] = (cs.splice((Solid))).createSignal(0);

  return (
    <div>
      <span>{"asked " + __cs_asked()}</span>
      {(($WaitingList) => <$WaitingList
        more={() => {
          __cs_setAsked(__cs_asked() + 1);
          return __cs_asked() < 5;
        }}
      />)(cs.splice((WaitingList)))}
    </div>
  );
})());

it("forBuildsOnce", async (t) => {
  await snapshotCase(t, "forBuildsOnce", cs.lift(0 || (() => (($ForBuildsOnce) => <$ForBuildsOnce />)(cs.splice((ForBuildsOnce))))()));
});

describe("a component that draws a list", () => {
  // The same claim with no bundle in it: `<For />` answers with a way of asking
  // too, so a fault in what draws a bundle would leave this alone.
  it("is built once, and draws what arrives", async () => {
    const { container } = render(await evaluate(() => cs.lift(0 || (() => (($ForBuildsOnce) => <$ForBuildsOnce />)(cs.splice((ForBuildsOnce))))())));

    assert.ok(screen.getByText("asked 0"));

    await settled();

    assert.equal(container.querySelectorAll("em").length, 2);
    assert.ok(
      screen.queryByText("asked 1"),
      "the component was built again for what it drew",
    );
  });
});
