import { rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { after } from "node:test";
import { build } from "@backtickjs/bundler";
import { transpile } from "@backtickjs/compiler";
import react from "@backtickjs/jsx-react-native/plugin";
import { type Client, createRuntime } from "@backtickjs/core";
import * as React from "react";
import type { ReactNode } from "react";
import { act } from "react";
import * as JSXRuntime from "react/jsx-runtime";
import { createRoot } from "react-dom/client";
import * as ReactNativeWeb from "react-native-web";
import ts from "typescript";

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

const written: string[] = [];
after(() => written.forEach((file) => rmSync(file)));

// A screen written for React Native, from its source: compiled with React's
// plugin, its `screen` export bundled for the app, run with
// `react-native-web` in place of React Native, and drawn. `press` taps what
// has a `testID`.
export async function drawReactNative(name: string, source: string) {
  const host = transpile(ts, {
    fileName: `${name}.tsx`,
    sourceText: source,
    transforms: [react()],
    compilerOptions: {
      jsx: ts.JsxEmit.ReactJSX,
      jsxImportSource: "@backtickjs/jsx-react-native",
    },
  });
  const file = join(import.meta.dirname, `${name}.host.tmp.mjs`);
  writeFileSync(file, host);
  written.push(file);
  const { screen } = (await import(file)) as { screen: Client<ReactNode> };
  const { code } = await build({
    input: screen,
    modules: {
      react: "19.2.3",
      "react/jsx-runtime": "19.2.3",
      "react-native": "0.86.3",
    },
  });
  const drawn = await createRuntime({
    moduleMap: {
      react: React,
      "react/jsx-runtime": JSXRuntime,
      "react-native": ReactNativeWeb,
    },
    installedPackages: { react: "19.2.3", "react-native": "0.86.3" },
  }).exec(code);

  const container = document.createElement("div");
  const root = createRoot(container);
  await act(async () => root.render(drawn));
  return {
    container,
    press: (id: string) =>
      act(async () =>
        (
          container.querySelector(`[data-testid="${id}"]`) as HTMLElement
        ).click(),
      ),
    unmount: () => act(() => root.unmount()),
  };
}
