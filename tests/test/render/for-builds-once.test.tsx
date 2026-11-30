import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { createSignal, For } from "solid-js" with { backtick: "client" };
import { render, screen } from "@solidjs/testing-library";
import { snapshotCase } from "../snapshotCase.ts";
import { settled } from "./dom.ts";
import { evaluate } from "../evaluate.ts";

// The same claim as `evaluateBuildsOnce`, with no bundle in it.
//
// A component is built once, however what it drew changes afterwards. `<For />`
// answers with a way of asking, the way a drawn bundle does, so if the fault
// were the drawn bundle's this would be untouched — and it is not.
//
// `asked` is the page's, so it survives a rebuild and counts them, and it ends
// one: once it stops saying yes, nothing is written and nothing runs again.
const answerItems = ["one", "two"];

const WaitingList = cs`(props: { more: () => boolean }) => {
  const [items, setItems] = $createSignal<string[]>([]);

  const started = window.setTimeout(() => {
    if (props.more()) {
      setItems($answerItems);
    }
  }, 0);

  return <$For each={items()}>{(item: string) => <em>{item}</em>}</$For>;
}`;

const ForBuildsOnce = cs`() => {
  const [asked, setAsked] = $createSignal(0);

  return (
    <div>
      <span>{"asked " + asked()}</span>
      <$WaitingList
        more={() => {
          setAsked(asked() + 1);
          return asked() < 5;
        }}
      />
    </div>
  );
}`;

it("forBuildsOnce", async (t) => {
  await snapshotCase(t, "forBuildsOnce", cs`<$ForBuildsOnce />`);
});

describe("a component that draws a list", () => {
  // The same claim with no bundle in it: `<For />` answers with a way of asking
  // too, so a fault in what draws a bundle would leave this alone.
  it("is built once, and draws what arrives", async () => {
    const { container } = render(await evaluate(() => cs`<$ForBuildsOnce />`));

    assert.ok(screen.getByText("asked 0"));

    await settled();

    assert.equal(container.querySelectorAll("em").length, 2);
    assert.ok(
      screen.queryByText("asked 1"),
      "the component was built again for what it drew",
    );
  });
});
