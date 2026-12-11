# @backtickjs/bundler

Turns a screen into one JavaScript file for the client. On each request, your server calls `render` with a server component; the bundler runs it and the server components it draws, and combines their data with the client scripts they return into a bundle. Scripts were already compiled at build time, so nothing is compiled or parsed per request.

## Install

```sh
npm install @backtickjs/bundler @backtickjs/core
```

## Usage

For React Native, answer each request with `render`; the app fetches the screen with `runtime.fetch` and runs it with `runtime.load`, from `@backtickjs/core`:

```tsx
import { createRender } from "@backtickjs/bundler";
import { Hono } from "hono";
import { Home } from "./Home.js";

const app = new Hono();
const render = createRender();
app.get("/", (c) => render(c.req.raw, <Home />));
```

For the web, serve the bundle in the page as text, and run it with `createRuntime` from `@backtickjs/core`, whose `moduleMap` holds the packages the page loads:

```tsx
import { build } from "@backtickjs/bundler";
import { cs } from "@backtickjs/core";
import { createRoot } from "react-dom/client" with { backtick: "client" };
import { Home } from "./Home.js";

const element = <Home />;
const { code } = await build({
  input: cs`$createRoot(document.getElementById("app")!).render($element)`,
  modules: {
    react: "19.2.3",
    "react/jsx-runtime": "19.2.3",
    "react-dom/client": "19.2.3",
  },
  sourcemap: "inline",
});
```

### `modules`

The modules the client provides, by specifier, each at the exact version of the package it comes from: `"react-dom/client": "19.2.3"`. The server decides which to bundle for: one app version, or the ones each build sends, as [`@backtickjs/core`](https://github.com/backtickjs/backtick/tree/main/packages/core#every-build-in-users-hands) puts them together. Those modules are left out of the bundle, which requires them. `build` rejects a script that imports from any other module.

`supports(specifier, range)` asks about the client's versions, for a server component choosing what to draw for the client the bundler is drawing for: `supports("expo-haptics", "^15")`. It asks about the modules of the build in progress, so it's called in a server component, while `build` runs it; outside one, it throws. A prerelease, such as `0.82.0-rc.1`, is compared as the version it is.

An import the app can't run throws an `Error` named `ClientImportError`. The app can't change, so `render` answers it with a 406 whose bundle throws an `Error` named `ClientImportError` when the app loads it. The app's error boundary decides what the user sees; to ask them to update, match it by name, as on the server: `error.name === "ClientImportError"`.

### `refuseImport`

Your rule for imports to refuse, for what you know about the app's versions: `({ name, from, version }) => string | undefined`, called once per import a bundle reaches, with the app's `version` of `from`. Return why to refuse it, and `build` throws a `ClientImportError` with that reason, as it does for a missing module; return nothing to allow it. None by default. The reason reaches the app in the error's message, so keep it free of anything sensitive.

```ts
import semver from "semver";

createRender({
  refuseImport: ({ name, from, version }) => {
    // a known security flaw
    if (
      from === "react-native-webview" &&
      semver.satisfies(version, "13.2.x")
    ) {
      return "react-native-webview 13.2.x has a known security flaw";
    }
    // an export whose props changed
    if (
      name === "Marker" &&
      from === "react-native-maps" &&
      semver.satisfies(version, "<1.20.0")
    ) {
      return "Marker's props changed in 1.20.0";
    }
    // builds you no longer support: every screen imports react-native
    if (from === "react-native" && semver.satisfies(version, "<0.81")) {
      return "builds before React Native 0.81 are no longer supported";
    }
  },
});
```

To draw something else for those builds instead of refusing, check with `supports` in a server component.

### `getModules`

The modules of the client a request is from, `(request) => ModuleVersions`, sync or async. By default, those the `x-backtick-modules` header `runtime.fetch` sends lists. Pass one when the server knows them another way, such as by a build id the app sends. What it throws refuses the request with a 400, so the app's error boundary gets it; its message reaches the app, so keep it free of anything sensitive.

```ts
createRender({
  getModules: (request) => {
    const modules = builds.get(request.headers.get("x-build-id"));
    if (modules === undefined) {
      throw new Error("Unknown build: update the app.");
    }
    return modules;
  },
});
```

### `onRefusal`

A refusal never reaches your framework's error handler or Sentry: `render` answers with a bundle that throws when the app loads it, so the app's error boundary decides what the user sees, and `onRefusal(error, request)` is where the server hears of it. It's called, and awaited, before each 400 or 406 in `render`'s table, and only observes: the answer doesn't change. By default it logs one line, such as `/settings: The bundle imports …`, with `console.error`; passing one replaces that. A 406 is expected once old builds are out; a 400 from the default `getModules` is a bug in an app's fetch.

```ts
createRender({
  onRefusal: (error, request) => {
    // old builds asking for screens they can't run: expected
    if (error.name === "ClientImportError") {
      return;
    }
    // a 400: something fetched without runtime.fetch
    Sentry.captureException(error, { extra: { url: request.url } });
  },
});
```

### What crosses into a script

Spliced values are written into the bundle as data, never as code. What can't cross, `build` rejects before anything reaches the client.

### What a bundle is

The body of a function of `module`, `exports` and `require`, whose `module.exports` is the value, starting with the pragma `// @backtickjs`, which the app checks for: whatever runs it hands it `require`, as a React Native app does through `createRuntime`, or a page with the modules its import map loads.

### Source maps

`sourcemap: "inline"` appends the map to the code as a `data:` URL, and returns it as `map`. Browsers apply it to a bundle's stack traces and in devtools; React Native's Hermes doesn't. The map names your server files and lines, not their content. `false` by default.

## API

- `build({ input, modules, refuseImport?, sourcemap? })`: runs the server components in `input` and returns `{ code, map }`. Async. `input` is a `Client<T>`: an element, as `<Home />`, or a script. Plain data is sent as a script, `` cs`${value}` ``. `code` is a `Bundle<T>` (from `@backtickjs/core`), which the client runs to a `T`; `map` is the source map, `undefined` unless `sourcemap` is `"inline"`.
- `supports(specifier, range)`: in a server component, whether the client being drawn for provides `specifier` at a version in `range`.
- What `build` throws: an `Error` named `ClientImportError` for a client import the client can't run: its module isn't one the client provides, or `refuseImport` refuses it. What it throws for a mistake in the server's code, such as a value it can't splice, is an `Error` to fix, as is anything a server component throws.
- `RefuseImport`: the type of `refuseImport`.
- `createRender({ getModules?, onRefusal?, refuseImport? }?)`: makes `render`, for a server that speaks the Fetch API's `Request` and `Response`, as Hono, Next.js route handlers and Workers do. `onRefusal(error, request)`: see above; one `console.error` line by default.
- `render(request, input, init?)`: `input`, a `Client<T>`, bundled for the modules `getModules` gives, by default those the request's `x-backtick-modules` header lists, as a `BundleResponse<T>` (from `@backtickjs/core`): `text/javascript`, `no-store`, with `init`'s status and headers, which win over its own.

  ```tsx
  const render = createRender();
  app.get("/", (c) => render(c.req.raw, <Home />));
  app.get("*", (c) => render(c.req.raw, <NotFound />, { status: 404 }));
  ```

  A request it can't serve a screen for is refused: after `onRefusal`, it's answered with a bundle, never stored, that throws when the app loads it, so `runtime.load` throws an `Error` with the same `name` and `message`. Those messages reach the app, `refuseImport`'s reasons and what `getModules` throws included.

  | Status | `name`              | What the request got wrong                                                                                            |
  | ------ | ------------------- | --------------------------------------------------------------------------------------------------------------------- |
  | 400    | its own             | What `getModules` threw. By default: no readable `x-backtick-modules` header, so fetch with `runtime.fetch`.          |
  | 406    | `ClientImportError` | An import the app can't run: a module it doesn't have, or one `refuseImport` refuses. The user has to update the app. |

  What the server got wrong, what the bundler rejects and what server components throw alike, is thrown to your framework, as Hono's `onError`.

- Types: `BuildOptions`, `BuildResult`, `ModuleVersions`.

## Related

- [`@backtickjs/core`](https://github.com/backtickjs/backtick/tree/main/packages/core): the `cs` tag, and `createRuntime`, which runs bundles in the app
- [`@backtickjs/jsx-react`](https://github.com/backtickjs/backtick/tree/main/packages/jsx-react), [`@backtickjs/jsx-react-native`](https://github.com/backtickjs/backtick/tree/main/packages/jsx-react-native), [`@backtickjs/jsx-solid`](https://github.com/backtickjs/backtick/tree/main/packages/jsx-solid): each framework's JSX
- [Quick start](https://backtickjs.dev/docs/)

## License

MIT
