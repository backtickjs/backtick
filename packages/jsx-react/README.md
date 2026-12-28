# @backtickjs/jsx-react

React's JSX for [Backtick.js](https://backtickjs.dev): a JSX runtime that type-checks the JSX in your server components against React's own types, and a compile plugin that runs React's JSX transform on each script at build time. Scripts import React itself in their file's `prelude`, as they do React Native and any other package. React is a peer dependency: this package is built against React 19.2.3, and works with any later 19.x.

For React Native, use [`@backtickjs/jsx-react-native`](https://github.com/backtickjs/backtick/tree/main/packages/jsx-react-native): the same JSX, typed without the web's elements.

## Install

```sh
npm install react react-dom @backtickjs/jsx-react @backtickjs/core @backtickjs/bundler @backtickjs/node-plugin
npm install -D @types/react @types/react-dom @backtickjs/tsc
```

The [repository's README](https://github.com/backtickjs/backtick#packages) says what each package is.

## Setup

In `tsconfig.json`, point JSX at this package and keep imports as written:

```jsonc
{
  "compilerOptions": {
    "verbatimModuleSyntax": true,
    "jsx": "react-jsx",
    "jsxImportSource": "@backtickjs/jsx-react",
  },
}
```

`verbatimModuleSyntax` keeps the import of a name you only splice, such as a client component from another file, which TypeScript would otherwise drop as unused.

In `package.json`, name the compile plugin:

```json
{
  "backtick": {
    "plugins": ["@backtickjs/jsx-react/plugin"]
  }
}
```

Run your server with `node --import @backtickjs/node-plugin server/index.tsx`.

## Usage

A client component, with a hook from React, and a server component that draws it beside a server value:

```tsx
// server/Home.tsx
import { prelude } from "@backtickjs/core";

const cs = prelude`
  import { useState } from "react";
`;

const Counter = cs`() => {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>
  );
}`;

export async function Home() {
  const assembledAt = new Date().toLocaleTimeString();
  return cs`(
    <main>
      <$Counter />
      <p>Your server assembled this page at {$assembledAt}.</p>
    </main>
  )`;
}
```

On each request, bundle it for the React versions the page loads, serve the bundle in the page as text, and run it with `createRuntime`, whose `moduleMap` holds `react` and `react/jsx-runtime`:

```tsx
import { build } from "@backtickjs/bundler";
import { Home } from "./Home.js";

const { code } = await build({
  input: <Home />,
  modules: { react: "19.2.3", "react/jsx-runtime": "19.2.3" },
});
```

In the page, run it and draw it:

```ts
import { type Bundle, createRuntime } from "@backtickjs/core";
import * as React from "react";
import { createRoot } from "react-dom/client";
import * as JsxRuntime from "react/jsx-runtime";

const runtime = createRuntime({
  moduleMap: { react: React, "react/jsx-runtime": JsxRuntime },
  installedPackages: { react: "19.2.3" },
});

const bundle = document.getElementById("bundle")!.textContent;
const page = runtime.exec(bundle as Bundle<React.ReactNode>);
createRoot(document.getElementById("app")!).render(page);
```

## What it exports

- `@backtickjs/jsx-react/jsx-runtime` and `@backtickjs/jsx-react/jsx-dev-runtime`: the JSX runtime for server components, and its `JSX` namespace.
- `@backtickjs/jsx-react/plugin`: the compile plugin, React's JSX transform, by TypeScript's own `react-jsx` emit.

## Related

- [`@backtickjs/core`](https://github.com/backtickjs/backtick/tree/main/packages/core): the `cs` tag
- [`@backtickjs/bundler`](https://github.com/backtickjs/backtick/tree/main/packages/bundler): builds bundles
- [`@backtickjs/jsx-react-native`](https://github.com/backtickjs/backtick/tree/main/packages/jsx-react-native): React Native's JSX
- [`@backtickjs/jsx-solid`](https://github.com/backtickjs/backtick/tree/main/packages/jsx-solid): Solid's JSX
- [Quick start](https://backtickjs.dev/docs/)

## License

MIT
