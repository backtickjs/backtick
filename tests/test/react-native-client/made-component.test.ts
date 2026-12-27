import assert from "node:assert/strict";
import { it } from "node:test";
import { drawReactNative } from "./drawReactNative.ts";

// A component made by a server function, from the label it's handed. Handed a
// server value, it reads nothing of the parent's, so it's one component, as at
// module level, and keeps its count. Handed one of the parent's locals, it
// depends on that render, so it's made again each render, as a component
// defined inside a render function is, and React remounts it.
const source = `
import { type Client, cs } from "@backtickjs/core";

const React = cs\`require("react")\`;

const RN = cs\`require("react-native")\`;

function counter(id: string, label: Client<string>) {
  return cs\`() => {
    const [count, setCount] = $React.useState(0);
    return (
      <$RN.Pressable testID={$id} onPress={() => setCount(count + 1)}>
        <$RN.Text>{$label} {count};</$RN.Text>
      </$RN.Pressable>
    );
  }\`;
}

async function Labelled({ id, label }: { id: string; label: Client<string> }) {
  const Counter = counter(id, label);
  return cs\`<$Counter />\`;
}

const Parent = cs\`() => {
  const [count, setCount] = $React.useState(0);
  return (
    <$RN.View>
      <$RN.Pressable testID="parent" onPress={() => setCount(count + 1)}>
        <$RN.Text>parent {count};</$RN.Text>
      </$RN.Pressable>
      {\${<Labelled id="fixed" label="fixed" />}}
      {\${<Labelled id="live" label={cs\`"live " + count\`} />}}
    </$RN.View>
  );
}\`;

export const screen = cs\`<$Parent />\`;
`;

it("a component made from a server value keeps its state", async () => {
  const { container, press, unmount } = await drawReactNative(
    "made-component-fixed",
    source,
  );
  await press("fixed");
  await press("parent");
  assert.equal(container.textContent, "parent 1;fixed 1;live 1 0;");
  await unmount();
});

it("a component made from a client local is made again", async () => {
  const { container, press, unmount } = await drawReactNative(
    "made-component-live",
    source,
  );
  await press("live");
  assert.equal(container.textContent, "parent 0;fixed 0;live 0 1;");
  await press("parent");
  assert.equal(container.textContent, "parent 1;fixed 0;live 1 0;");
  await unmount();
});
