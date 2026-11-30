import assert from "node:assert/strict";
import { rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { after, it } from "node:test";
import { bundler } from "@backtickjs/bundler";
import { transpile } from "@backtickjs/compiler";
import react from "@backtickjs/jsx-react/plugin";
import * as React from "react";
import type { ReactNode } from "react";
import { type Client, createRuntime } from "@backtickjs/core";
import { act } from "react";
import * as JSXRuntime from "react/jsx-runtime";
import { createRoot } from "react-dom/client";
import * as ReactNativeWeb from "react-native-web";
import ts from "typescript";

// A server's screen: a client component of React Native's components, its
// state React's, drawn by a server component.
const source = `
import { cs } from "@backtickjs/core";
import { useState } from "react" with { backtick: "client" };
import { Pressable, Text, View } from "react-native" with { backtick: "client" };

const Counter = cs\`(props: { label: string }) => {
  const [count, setCount] = $useState(0);
  return (
    <$Pressable testID={props.label} onPress={() => setCount(count + 1)}>
      <$Text>{props.label}: {count}</$Text>
    </$Pressable>
  );
}\`;

function Home({ labels }: { labels: string[] }) {
  return cs\`<$View>{$labels.map((label) => <$Counter key={label} label={label} />)}</$View>\`;
}

export const screen = <Home labels={["Apples", "Pears"]} />;
`;

const written: string[] = [];
after(() => written.forEach((file) => rmSync(file)));

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

it("draws a server's screen with the app's React Native", async () => {
  // The server: the screen compiled, run, and bundled for the app.
  const host = transpile(
    ts,
    "screen.tsx",
    source,
    "@backtickjs/jsx-react",
    undefined,
    { plugins: [react()] },
  );
  const file = join(import.meta.dirname, "screen.host.tmp.mjs");
  writeFileSync(file, host);
  written.push(file);
  const { screen } = (await import(file)) as { screen: Client<ReactNode> };
  const built = await bundler.build({
    input: screen,
    modules: {
      react: "19.2.3",
      "react/jsx-runtime": "19.2.3",
      "react-native": "0.86.3",
    },
  });
  const { code } = built.generate();

  // The app: the bundle run with its packages, `react-native-web` standing in
  // for React Native, and drawn.
  const drawn = await createRuntime({
    moduleMap: {
      react: React,
      "react/jsx-runtime": JSXRuntime,
      "react-native": ReactNativeWeb,
    },
    installedPackages: { react: "19.2.3", "react-native": "0.86.3" },
    load: async (input, init, runtime) => {
      const response = await runtime.fetch(input, init);
      return runtime.exec(await response.text());
    },
  }).exec(code);
  const errors: unknown[] = [];
  const error = console.error;
  console.error = (...args: unknown[]) => errors.push(String(args[0]));
  try {
    const container = document.createElement("div");
    const root = createRoot(container);
    await act(async () => root.render(drawn));
    assert.equal(container.textContent, "Apples: 0Pears: 0");
    await act(async () =>
      (container.querySelector('[data-testid="Pears"]') as HTMLElement).click(),
    );
    assert.equal(container.textContent, "Apples: 0Pears: 1");
    await act(() => root.unmount());
  } finally {
    console.error = error;
  }
  assert.deepEqual(errors, []);
});
