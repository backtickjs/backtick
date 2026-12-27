import assert from "node:assert/strict";
import { it } from "node:test";
import { drawReactNative } from "./drawReactNative.ts";

// A component made by a function called in place, which sets something up and
// returns the component. Its result is a value, as a module-level const is:
// made once for the bundle, so the component it returns is one component, and
// keeps its state when the parent renders again.
const source = `
import { cs } from "@backtickjs/core";

const React = cs\`require("react")\`;

const RN = cs\`require("react-native")\`;

const Counter = cs\`(() => {
  const color = "#0a7ea4";
  return () => {
    const [count, setCount] = $React.useState(0);
    return (
      <$RN.Pressable testID="counter" onPress={() => setCount(count + 1)}>
        <$RN.Text style={{ color }}>counter {count};</$RN.Text>
      </$RN.Pressable>
    );
  };
})()\`;

const Parent = cs\`() => {
  const [count, setCount] = $React.useState(0);
  return (
    <$RN.View>
      <$RN.Pressable testID="parent" onPress={() => setCount(count + 1)}>
        <$RN.Text>parent {count};</$RN.Text>
      </$RN.Pressable>
      <$Counter />
    </$RN.View>
  );
}\`;

export const screen = cs\`<$Parent />\`;
`;

it("a component made by a called function keeps its state", async () => {
  const { container, press, unmount } = await drawReactNative(
    "called-component",
    source,
  );
  await press("counter");
  assert.equal(container.textContent, "parent 0;counter 1;");
  await press("parent");
  assert.equal(container.textContent, "parent 1;counter 1;");
  await unmount();
});
