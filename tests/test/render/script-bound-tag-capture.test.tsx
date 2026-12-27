import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { snapshotCase } from "../snapshotCase.ts";
import { evaluate } from "../evaluate.ts";

const Solid = cs`require("solid-js")`;

// A tag naming a function an enclosing script holds. The nested script captures
// it the way it captures any binding, and calls it as a component: once, with
// its props read on access.
const ScriptBoundTagCapture = cs`() => {
  const [count, setCount] = $Solid.createSignal(0);
  const Badge = (props: { n: number }) => <b>{"n " + props.n}</b>;

  return (
    <div>
      {${cs`<Badge n={count()} />`}}
      {${cs`() => {
        const skipped = 10;
        return ${cs`<Badge n={count() + 100} />`};
      }`}()}
      {${cs`<section>{${cs`<Badge n={count() + 1000} />`}}</section>`}}
      {
        ${cs`(
          <$Solid.For each={[1, 2]}>
            {(m: number) => <Badge n={m * count()} />}
          </$Solid.For>
        )`}
      }
      <button onclick={() => setCount(count() + 1)}>more</button>
    </div>
  );
}`;

it("scriptBoundTagCapture", async (t) => {
  await snapshotCase(
    t,
    "scriptBoundTagCapture",
    cs`<$ScriptBoundTagCapture />`,
  );
});

describe("a tag naming a function the script holds", () => {
  it("calls one an enclosing script holds, however the call is nested", async () => {
    const { container } = render(
      await evaluate(() => cs`<$ScriptBoundTagCapture />`),
    );
    const badges = () => [...container.querySelectorAll("b")];
    const before = badges();
    const texts = () => badges().map((b) => b.textContent);
    assert.deepEqual(texts(), ["n 0", "n 100", "n 1000", "n 0", "n 0"]);

    await userEvent.click(screen.getByRole("button", { name: "more" }));

    assert.deepEqual(texts(), ["n 1", "n 101", "n 1001", "n 1", "n 2"]);
    assert.deepEqual(badges(), before, "the same <b>s");
  });
});
