# @backtickjs/jsx-solid

Solid's JSX for [Backtick.js](https://backtickjs.dev): a JSX runtime that type-checks the JSX in your server components against Solid's own types, and a compile plugin that runs Solid's compiler at build time: on each script for the browser, and on your server components' JSX for server rendering. Solid itself is imported for the client, as any other package is: `import { createSignal } from "solid-js" with { backtick: "client" }`. Solid is a peer dependency: this package is built against Solid 1.9.14, and works with any later 1.x.

## Install

```sh
npm install solid-js @backtickjs/jsx-solid @backtickjs/core @backtickjs/bundler @backtickjs/node-plugin
npm install -D @backtickjs/tsc
```

The [repository's README](https://github.com/backtickjs/backtick#packages) says what each package is.

## Setup

In `tsconfig.json`, point JSX at this package and keep imports as written:

```jsonc
{
  "compilerOptions": {
    "verbatimModuleSyntax": true,
    "jsx": "react-jsx",
    "jsxImportSource": "@backtickjs/jsx-solid",
  },
}
```

`verbatimModuleSyntax` keeps the import of a name you only splice, such as a client component from another file, which TypeScript would otherwise drop as unused. `"jsx": "react-jsx"` is for editors and type checking; with the plugin, Solid's compiler compiles all JSX: server components' for server rendering, scripts' for the browser.

In `package.json`, name the compile plugin:

```json
{
  "backtick": {
    "plugins": ["@backtickjs/jsx-solid/plugin"]
  }
}
```

Run your server with `node --import @backtickjs/node-plugin server/index.tsx`.

## Usage

A client component, with Solid's signal imported for the client, and a server component that draws it beside a server value:

```tsx
// server/Home.tsx
import { cs } from "@backtickjs/core";
import { createSignal } from "solid-js" with { backtick: "client" };

const Counter = cs`() => {
  const [count, setCount] = $createSignal(0);
  return (
    <button onClick={() => setCount(count() + 1)}>
      Clicked {count()} times
    </button>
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

On each request, bundle it for the Solid version the page loads, and serve the result as a `<script type="module">`, with an import map that resolves `solid-js`, `solid-js/web` and `solid-js/store`:

```tsx
import { build } from "@backtickjs/bundler";
import { cs } from "@backtickjs/core";
import { render } from "solid-js/web" with { backtick: "client" };
import { Home } from "./Home.js";

const element = <Home />;
const { code } = await build({
  input: cs`$render(() => $element, document.getElementById("app")!)`,
  modules: {
    "solid-js": "1.9.17",
    "solid-js/store": "1.9.17",
    "solid-js/web": "1.9.17",
  },
});
```

## What it exports

- `@backtickjs/jsx-solid/jsx-runtime` and `@backtickjs/jsx-solid/jsx-dev-runtime`: the JSX runtime for server components, and its `JSX` namespace.
- `@backtickjs/jsx-solid/plugin`: the compile plugin, Solid's compiler (`babel-preset-solid`): server rendering for server components, DOM output for scripts.

## Related

- [`@backtickjs/core`](https://github.com/backtickjs/backtick/tree/main/packages/core): the `cs` tag
- [`@backtickjs/bundler`](https://github.com/backtickjs/backtick/tree/main/packages/bundler): builds bundles
- [`@backtickjs/jsx-react`](https://github.com/backtickjs/backtick/tree/main/packages/jsx-react): React's JSX
- [`@backtickjs/jsx-react-native`](https://github.com/backtickjs/backtick/tree/main/packages/jsx-react-native): React Native's JSX
- [Quick start](https://backtickjs.dev/docs/)

## License

MIT
