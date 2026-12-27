import assert from "node:assert/strict";
import { it } from "node:test";
import { drawReactNative } from "./drawReactNative.ts";

// A server component handed its parent's state, drawing a client component
// with state of its own: the title follows the parent, and the child keeps
// its count across the parent's renders, as React keeps any child's.
// `state/section-state.test.tsx` is the same in Solid.
const source = `
import { type Client, cs } from "@backtickjs/core";

const React = cs\`require("react")\`;

const RN = cs\`require("react-native")\`;

const CounterButton = cs\`() => {
  const [count, setCount] = $React.useState(0);
  return (
    <$RN.Pressable testID="child" onPress={() => setCount(count + 1)}>
      <$RN.Text>child {count}</$RN.Text>
    </$RN.Pressable>
  );
}\`;

async function Section({ title }: { title: Client<string> }) {
  return cs\`(
    <$RN.View>
      <$RN.Text>{$title}</$RN.Text>
      <$CounterButton />
    </$RN.View>
  )\`;
}

const Parent = cs\`() => {
  const [count, setCount] = $React.useState(0);
  return (
    <$RN.View>
      <$RN.Pressable testID="parent" onPress={() => setCount(count + 1)}>
        <$RN.Text>parent {count}</$RN.Text>
      </$RN.Pressable>
      {\${<Section title={cs\`"Section " + count\`} />}}
    </$RN.View>
  );
}\`;

export const screen = cs\`<$Parent />\`;
`;

it("a server component's client child keeps its state", async () => {
  const { container, press, unmount } = await drawReactNative(
    "section-state",
    source,
  );
  await press("child");
  await press("parent");
  assert.equal(container.textContent, "parent 1Section 1child 1");
  await unmount();
});
