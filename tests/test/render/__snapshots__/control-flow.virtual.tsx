import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import { evaluate } from "../evaluate.ts";
import { render, screen } from "@solidjs/testing-library";
import { snapshotCase } from "../snapshotCase.ts";

const cs = prelude`
  import { ErrorBoundary, Index, Match, Suspense, Switch } from "solid-js";
  import { Portal } from "solid-js/web";
`;

// Solid's control flow in a script, as Solid types and draws it.

const rows = ["first", "second"];

const indexed = cs.lift(0 || (() => (
  <ul>
    <__cs_Index each={(cs.splice((rows)))}>
      {(__cs_row: () => string, __cs_index: number) => <li>{__cs_index + ": " + __cs_row()}</li>}
    </__cs_Index>
  </ul>
))());

const switched = cs.lift(0 || (() => (
  <__cs_Switch fallback={<p>none</p>}>
    <__cs_Match when={1 > 2}>
      <p>wrong</p>
    </__cs_Match>
    <__cs_Match when={2 > 1}>
      <p>right</p>
    </__cs_Match>
  </__cs_Switch>
))());

// A boundary, a portal and what they hold are components, drawn where they're
// placed, as in plain Solid: made at load, they'd have no owner to catch,
// suspend or clean up in.
const Thrower = cs.lift(0 || (() => () => {
  throw "drawn wrong";
})());
const caught = cs.lift(0 || (() => () => (
  <__cs_ErrorBoundary fallback={<p>caught</p>}>
    {(($Thrower) => <$Thrower />)(cs.splice((Thrower)))}
  </__cs_ErrorBoundary>
))());

const suspended = cs.lift(0 || (() => () => (
  <__cs_Suspense fallback={<p>loading</p>}>
    <p>loaded</p>
  </__cs_Suspense>
))());

const portaled = cs.lift(0 || (() => () => (
  <div>
    <p>here</p>
    <__cs_Portal>
      <p>elsewhere</p>
    </__cs_Portal>
  </div>
))());

describe("control flow in a script", () => {
  it("draws each position with Index", async () => {
    render(await evaluate(() => indexed));
    assert.deepEqual(
      screen.getAllByRole("listitem").map((item) => item.textContent),
      ["0: first", "1: second"],
    );
  });

  it("draws the first Match that holds", async () => {
    render(await evaluate(() => switched));
    assert.ok(screen.getByText("right"));
    assert.equal(screen.queryByText("wrong"), null);
  });

  it("draws the fallback of an ErrorBoundary around a script that throws", async () => {
    render(await evaluate(caught));
    assert.ok(screen.getByText("caught"));
  });

  it("draws a Portal's children outside where it stands", async () => {
    const { container } = render(await evaluate(portaled));
    assert.ok(container.textContent?.includes("here"));
    assert.ok(!container.textContent?.includes("elsewhere"));
    assert.ok(screen.getByText("elsewhere"));
  });

  it("draws Suspense's children when nothing is pending", async () => {
    render(await evaluate(suspended));
    assert.ok(screen.getByText("loaded"));
  });
});

it("indexed", async (t) => {
  await snapshotCase(t, "indexed", indexed);
});

it("switched", async (t) => {
  await snapshotCase(t, "switched", switched);
});


  import { ErrorBoundary as __cs_ErrorBoundary, Index as __cs_Index, Match as __cs_Match, Suspense as __cs_Suspense, Switch as __cs_Switch } from "solid-js";
  import { Portal as __cs_Portal } from "solid-js/web";
