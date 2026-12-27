import assert from "node:assert/strict";
import { it } from "node:test";
import { drawReactNative } from "./drawReactNative.ts";

// A component made by an expression, `memo(…)`, with state of its own, drawn
// by a parent that re-renders. An expression is a value, as `memo(…)` at
// module level is: one component for the bundle, which keeps its state.
const source = `
import { cs } from "@backtickjs/core";

const React = cs\`require("react")\`;

const RN = cs\`require("react-native")\`;

const Row = cs\`$React.memo(() => {
  const [count, setCount] = $React.useState(0);
  return (
    <$RN.Pressable testID="row" onPress={() => setCount(count + 1)}>
      <$RN.Text>row {count}</$RN.Text>
    </$RN.Pressable>
  );
})\`;

const Parent = cs\`() => {
  const [count, setCount] = $React.useState(0);
  return (
    <$RN.View>
      <$RN.Pressable testID="parent" onPress={() => setCount(count + 1)}>
        <$RN.Text>parent {count}</$RN.Text>
      </$RN.Pressable>
      <$Row />
    </$RN.View>
  );
}\`;

export const screen = cs\`<$Parent />\`;
`;

it("a memo component keeps its state when its parent re-renders", async () => {
  const { container, press, unmount } = await drawReactNative(
    "memo-state",
    source,
  );
  await press("row");
  assert.equal(container.textContent, "parent 0row 1");
  await press("parent");
  assert.equal(container.textContent, "parent 1row 1");
  await unmount();
});

// The same row, kept: written as a function, it's one function, and `memo(…)`
// runs once per parent, in `useMemo`, as React makes a component once when it
// can't be made at module level.
const kept = `
import { cs } from "@backtickjs/core";

const React = cs\`require("react")\`;

const RN = cs\`require("react-native")\`;

const Row = cs\`() => {
  const [count, setCount] = $React.useState(0);
  return (
    <$RN.Pressable testID="row" onPress={() => setCount(count + 1)}>
      <$RN.Text>row {count}</$RN.Text>
    </$RN.Pressable>
  );
}\`;

const Parent = cs\`() => {
  const MemoRow = $React.useMemo(() => $React.memo($Row), []);
  const [count, setCount] = $React.useState(0);
  return (
    <$RN.View>
      <$RN.Pressable testID="parent" onPress={() => setCount(count + 1)}>
        <$RN.Text>parent {count}</$RN.Text>
      </$RN.Pressable>
      <MemoRow />
    </$RN.View>
  );
}\`;

export const screen = cs\`<$Parent />\`;
`;

it("a memo component made once per parent keeps its state", async () => {
  const { container, press, unmount } = await drawReactNative(
    "memo-state-kept",
    kept,
  );
  await press("row");
  await press("parent");
  assert.equal(container.textContent, "parent 1row 1");
  await unmount();
});
