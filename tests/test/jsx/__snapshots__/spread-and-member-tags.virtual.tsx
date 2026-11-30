import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { evaluate } from "../evaluate.ts";

// JSX a script writes as Solid code: attributes spread onto an element, and a
// tag naming a component its own object holds.
const Spread = cs.lift(0 || (() => () => {
  const __cs_rest = { title: "spread", "data-kind": "span" };
  return <span {...__cs_rest}>styled</span>;
})());

const FinePrint = cs.lift(0 || (() => () => {
  const __cs_Text = {
    Small: (__cs_props: { children: string }) => <small>{__cs_props.children}</small>,
  };
  return <__cs_Text.Small>fine print</__cs_Text.Small>;
})());

describe("JSX in a script", () => {
  it("spreads attributes onto an element", async () => {
    render(await evaluate(() => cs.lift(0 || (() => (($Spread) => <$Spread />)(cs.splice((Spread))))())));
    const span = screen.getByText("styled");
    assert.equal(span.getAttribute("title"), "spread");
    assert.equal(span.getAttribute("data-kind"), "span");
  });

  it("draws a component a member tag names", async () => {
    render(await evaluate(() => cs.lift(0 || (() => (($FinePrint) => <$FinePrint />)(cs.splice((FinePrint))))())));
    assert.equal(screen.getByText("fine print").tagName, "SMALL");
  });
});
