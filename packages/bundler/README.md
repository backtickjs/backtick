# @backtickjs/bundler

Turns a screen into one JavaScript file for the client. On each request, your server calls `bundler.build` with a server component; the bundler runs it and the server components it draws, and combines their data with the client scripts they return into a bundle. Scripts were already compiled at build time, so nothing is compiled or parsed per request.

## Install

```sh
npm install @backtickjs/bundler @backtickjs/core
```

## Usage

For React Native, write CommonJS and serve it; the app fetches it and runs it with a runtime from `createRuntime`, in `@backtickjs/core`:

```tsx
import { bundler } from "@backtickjs/bundler";
import { Home } from "./Home.js";

const modules = {
  react: "19.2.3",
  "react/jsx-runtime": "19.2.3",
  "react-native": "0.86.3",
};

// In a request handler:
const build = await bundler.build({ input: <Home />, modules });
const { code } = build.generate();
response.setHeader("content-type", "text/javascript");
response.end(code);
```

For the web, write an ES module whose default export is the value, and load it with `<script type="module">` and an import map for the packages the page provides:

```tsx
import { bundler } from "@backtickjs/bundler";
import { cs } from "@backtickjs/core";
import { createRoot } from "react-dom/client" with { backtick: "client" };
import { Home } from "./Home.js";

const element = <Home />;
const build = await bundler.build({
  input: cs`$createRoot(document.getElementById("app")!).render($element)`,
  modules: {
    react: "19.2.3",
    "react/jsx-runtime": "19.2.3",
    "react-dom/client": "19.2.3",
  },
});
const { code } = build.generate({ sourcemap: true });
```

### `modules`

The modules the client provides, by specifier, each at the exact version of the package it comes from: `"react-dom/client": "19.2.3"`. The server decides which to bundle for: one app version, or the ones each build sends, as [`@backtickjs/core`](https://github.com/backtickjs/backtick/tree/main/packages/core#every-build-in-users-hands) puts them together. Those modules are left out of the bundle, which requires them. `build` rejects a script that imports from any other module.

`supports(specifier, range)` asks about the client's versions, for a server component choosing what to draw for the client the bundler is drawing for: `supports("expo-haptics", "^15")`. It asks about the modules of the build in progress, so it's called in a server component, while `build` runs it; outside one, it throws. A prerelease, such as `0.82.0-rc.1`, is compared as the version it is.

A refused import throws `ClientImportError`. The client can't change, so `render` answers it with a 406 whose bundle throws it, which the app answers with a screen asking to update, by the error's `name`, and hands it to `onBundlerError`. A server that draws such a client something else instead catches it around `build`:

```ts
try {
  bundle = await bundler.build({ input: <Home />, modules });
} catch (error) {
  if (!(error instanceof ClientImportError)) {
    throw error;
  }
  bundle = await bundler.build({ input: <Simpler />, modules });
}
```

### `refuseImport`

Your rule for imports to refuse, for what you know about the app's versions: `({ name, from, version }) => string | undefined`, called once per import a bundle reaches, with the app's `version` of `from`. Return why to refuse it, and `build` throws a `ClientImportError` with that reason, as it does for a missing module; return nothing to allow it. None by default. The reason reaches the app in the error's message, so keep it free of anything sensitive.

```ts
createRender({
  onBundlerError,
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

### What crosses into a script

Spliced values are written into the bundle as data, never as code. What can't cross, `build` rejects before anything reaches the client.

### What a bundle is

The body of a function of `module`, `exports` and `require`, whose `module.exports` is the value, starting with the pragma `// @backtickjs`, which the app checks for: whatever runs it hands it `require`, as a React Native app does through `createRuntime`, or a page with the modules its import map loads.

### Source maps

`sourcemap: true` appends the map to the code as a `data:` URL, and returns it as `map`. Browsers apply it to a bundle's stack traces and in devtools; React Native's Hermes doesn't. The map names your server files and lines, not their content. None by default.

## API

- `bundler.build({ input, modules, refuseImport? })`: runs the server components in `input` and returns a `Build`. Async. `input` is a `Client<T>`: an element, as `<Home />`, or a script. Plain data is sent as a script, `` cs`${value}` ``.
- `Build.generate({ sourcemap })`: writes the bundle; returns `{ code, map }`, where `code` is a `Bundle<T>` (from `@backtickjs/core`) for an `input` of `Client<T>`, which the client runs to a `T`, and `map` is `null` without a source map.
- `supports(specifier, range)`: in a server component, whether the client being drawn for provides `specifier` at a version in `range`.
- `BundlerError`: what `build` throws when it refuses its input, such as a value it can't splice. An error a server component throws passes through as it is.
- `ClientImportError`, a `BundlerError`: what `build` throws for a client import the client can't run: its module isn't one the client provides, or `refuseImport` refuses it.
- `RefuseImport`: the type of `refuseImport`.
- `createRender({ onBundlerError, refuseImport? })`: makes `render`, for a server that speaks the Fetch API's `Request` and `Response`, as Hono, Next.js route handlers and Workers do. `onBundlerError(error, request)` is called with each `BundlerError` `render` answers; it's required, so where refusals go is a choice, and `() => {}` drops them.
- `render(request, input, init?)`: `input`, a `Client<T>`, bundled for the modules the request's `x-backtick-modules` header lists, as CommonJS, which an app runs against its own modules on every platform, as a `BundleResponse<T>` (from `@backtickjs/core`): `text/javascript`, `no-store`, with `init`'s status and headers, which win over its own. A bundle it can't make is answered with a bundle that throws the `BundlerError`, so the app's `exec` throws an `Error` with its `name` and `message`, never stored: a 400 for a missing or unreadable `x-backtick-modules`, a 406 for a `ClientImportError`, and a 500 for anything else the bundler refuses in the server's code. An error a server component throws passes through.

  ```tsx
  const render = createRender({
    onBundlerError: (error) => console.error(error),
  });
  app.get("/", (c) => render(c.req.raw, <Home />));
  if (!show) return render(c.req.raw, <NotFound />, { status: 404 });
  ```

- Types: `BuildOptions`, `Build`, `GenerateOptions`, `Generated`, `ModuleVersions`.

## Related

- [`@backtickjs/core`](https://github.com/backtickjs/backtick/tree/main/packages/core): the `cs` tag, and `createRuntime`, which runs bundles in the app
- [`@backtickjs/jsx-react`](https://github.com/backtickjs/backtick/tree/main/packages/jsx-react), [`@backtickjs/jsx-solid`](https://github.com/backtickjs/backtick/tree/main/packages/jsx-solid): each framework's JSX
- [Quick start](https://backtickjs.dev/docs/)

## License

MIT
