## 1. Install

Start from a new Expo app, or use your own (Node 22.15 or later):

```sh
npx create-expo-app my-app
cd my-app
npm install @backtickjs/core         # Defines and runs ClientScripts
npm install @backtickjs/bundler      # Bundles ClientScripts into one JS file per request
npm install @backtickjs/node-plugin  # Compiles ClientScripts in Node
npm install @backtickjs/jsx-react    # Compiles their JSX for React
npm install @backtickjs/expo         # Compiles them for Expo
npm install hono @hono/node-server   # Your web server; any will do
npm install -D @backtickjs/tsc       # tsc that also checks ClientScripts
npm install -D @types/node           # Node types for your server
```

Merge these into `package.json`:

```jsonc
"scripts": {
  // ...
  "postinstall": "backtick-installed-packages > installed-packages.json",
  "dev:server": "node --watch --import @backtickjs/node-plugin server/index.tsx",
  "typecheck": "backtick-tsc -p server --noEmit && tsc --noEmit"
},
"backtick": {
  "plugins": ["@backtickjs/jsx-react/plugin", "@backtickjs/expo/plugin"]
}
```

Then run `npm install` again to write `installed-packages.json`.

## 2. Write a server

```tsx title="server/index.tsx"
// Server and client code share this file. Server imports, as usual:
import { cs } from "@backtickjs/core";
import { createRender } from "@backtickjs/bundler";
import { reloadExpo } from "@backtickjs/expo/server";
import { serve } from "@hono/node-server";
import { Hono } from "hono";

// Client imports. Use them only inside client scripts, cs`…`, spliced in with $:
import { useState } from "react" with { backtick: "client" };
import { Pressable, StyleSheet, Text } from "react-native" with { backtick: "client" };
import { SafeAreaView } from "react-native-safe-area-context" with { backtick: "client" };

// A client value: made once, on the client.
const styles = cs`$StyleSheet.create({
  button: { margin: 24, padding: 20, borderRadius: 16, backgroundColor: "#0a7ea4" },
  label: { color: "white", fontSize: 18 },
  time: { color: "white", opacity: 0.8 },
})`;

// A client component: it runs on the client, like any React Native component.
const Counter = cs`(props: { time: string }) => {
  const [count, setCount] = $useState(0);
  return (
    <$Pressable style={$styles.button} onPress={() => setCount(count + 1)}>
      <$Text style={$styles.label}>Tapped {count} times</$Text>
      <$Text style={$styles.time}>Sent by your server at {props.time}</$Text>
    </$Pressable>
  );
}`;

// A server component: it runs on your server for each request.
function Home() {
  const time = new Date().toLocaleTimeString();
  return cs`(
    <$SafeAreaView>
      <$Counter time={$time} />
    </$SafeAreaView>
  )`;
}

const render = createRender({ onBundlerError: console.error });
const app = new Hono();
app.get("/", (c) => render(c.req.raw, <Home />));
serve({ fetch: app.fetch, port: 3000 }, () => reloadExpo());
```

Give your server its own `tsconfig.json`:

```json title="server/tsconfig.json"
{
  "compilerOptions": {
    "verbatimModuleSyntax": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "target": "esnext",
    "strict": true,
    "noEmit": true,
    "skipLibCheck": true,
    "types": ["node"],
    "jsx": "react-jsx",
    "jsxImportSource": "@backtickjs/jsx-react"
  }
}
```

Exclude it from your app's `tsconfig.json`, next to `"include"`:

```json
"exclude": ["server"]
```

Start it:

```sh
npm run dev:server
```

## 3. Connect your app

List the packages a screen may use:

```ts title="src/backtick.ts"
import { createRuntime } from "@backtickjs/core";
import * as React from "react";
import * as JSXRuntime from "react/jsx-runtime";
import * as ReactNative from "react-native";
import * as SafeArea from "react-native-safe-area-context";
import installedPackages from "../installed-packages.json";

export const backtick = createRuntime({
  moduleMap: {
    react: React,
    "react/jsx-runtime": JSXRuntime,
    "react-native": ReactNative,
    "react-native-safe-area-context": SafeArea,
  },
  installedPackages,
});
```

Add a helper that fetches and runs a screen:

```ts title="src/fetch-screen.ts"
import Constants from "expo-constants";
import type { ReactElement } from "react";
import { backtick } from "./backtick";

const devHost = Constants.expoConfig?.hostUri?.split(":")[0];

const origin = devHost
  ? `http://${devHost}:3000` // development: your computer
  : "https://api.yourapp.com"; // production: your server

export async function fetchScreen(path: string): Promise<ReactElement> {
  const url = new URL(path, origin);
  if (url.origin !== origin) {
    throw new Error(`Invalid origin: ${url.origin}`);
  }
  const response = await backtick.fetch<ReactElement>(url);
  return backtick.exec(await response.text());
}
```

## 4. Draw the screen

Replace your home screen:

```tsx title="src/app/index.tsx"
import { Suspense, useState } from "react";
import { ActivityIndicator } from "react-native";
import { fetchScreen } from "../fetch-screen";

export default function Home() {
  const [screen] = useState(() => fetchScreen("/"));
  return <Suspense fallback={<ActivityIndicator />}>{screen}</Suspense>;
}
```

Start your app in another terminal:

```sh
npm start
```

It shows a button with your server's time. Tap it: the count goes up in your app. Edit `server/index.tsx` and save: it reloads.

Run `npm run typecheck` to check your server, its ClientScripts and your app, or get [Backtick.js for VS Code](https://marketplace.visualstudio.com/items?itemName=backtickjs.backtick-vscode) to check them as you type. A new Expo app reports one error of its own, in `src/components/app-tabs.web.tsx`.
