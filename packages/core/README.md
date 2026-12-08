# @backtickjs/core

The `cs` tag and the types around it. A client script, written `` cs`…` `` inside a server component, is code that runs on the client; values from the server cross into it as splices written `$name`, type-checked on both sides. Every Backtick.js app imports `cs` from here, whatever its UI framework.

`cs` is compiled at build time, so a project also needs a build plugin (`@backtickjs/node-plugin` or `@backtickjs/bun-plugin`), its framework's JSX package (`@backtickjs/jsx-react`, `@backtickjs/jsx-react-native` or `@backtickjs/jsx-solid`) and `@backtickjs/tsc` for type checking. Called without the compiler, `cs` throws. The [Quick start](https://backtickjs.dev/docs/) sets all of this up.

## Install

```sh
npm install @backtickjs/core
```

## Usage

A server component reads data on the server and returns a client script. A client component is a script written as an arrow function, used as a `<$Name>` tag:

```tsx
import { cs } from "@backtickjs/core";
import { useState } from "react" with { backtick: "client" };

// A client component: it runs on the client.
const Counter = cs`(props: { start: number }) => {
  const [count, setCount] = $useState(props.start);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}`;

// A server component: it runs on your server for every request.
export async function Home() {
  const node = process.version;
  return cs`(
    <main>
      <p>Assembled with Node {$node}.</p>
      <$Counter start={3} />
    </main>
  )`;
}
```

`$node` and `$Counter` are splices: `node` is a server variable, written into the bundle as data; `Counter` is a script. `$useState` is a splice too, of an export the client provides. What can be spliced is `Spliceable`: data, and scripts.

A script is one value for the bundle, made when it loads, as a module-level `const` is: a context or a store every component shares is written as one. Code that runs at each use is a function, called where it's used.

```tsx
import { cs } from "@backtickjs/core";
import { createContext, useContext } from "react" with { backtick: "client" };

const ThemeContext = cs`$createContext("light")`;
const Label = cs`() => <p>{$useContext($ThemeContext)}</p>`;
// In a script: <$ThemeContext.Provider value="dark"><$Label /></$ThemeContext.Provider>
```

To use a package the client provides, import it with `with { backtick: "client" }`. The server never loads it: each name is what the client provides, typed as the package types it, and a script splices it:

```ts
import { greet } from "my-native-module" with { backtick: "client" };
// In a script: cs`<p>{$greet()}</p>`
```

The package must be installed where the server's file finds it, for its types and its version. The client must provide it, and the server must list it in the bundler's `modules`. The compiler writes each name as what `createImport({ name, from, version })` makes, which a hand-written import can call too.

To draw for clients on two majors of a package, install both, one under an alias: `"acme-ui-2": "npm:acme-ui@2"`. An import from either is of `acme-ui`, the module clients provide, typed against its own version; `supports`, in a server component, picks the one the client can run:

```ts
import { Button } from "acme-ui" with { backtick: "client" };
import { Button as Button2 } from "acme-ui-2" with { backtick: "client" };

function Save() {
  return supports("acme-ui", "^2.0.0")
    ? cs`<$Button2 tone="primary">Save</$Button2>`
    : cs`<$Button variant="primary">Save</$Button>`;
}
```

## Every build in users' hands

A store build carries the modules it was built with, at their versions, for as long as it's installed, while your server moves on. Each build sends the modules it carries, and the server bundles its screens for exactly those: there's nothing to record before a build ships, and any version of your server can draw for any build.

1. **The app's module map** offers what screens may require, each from a package in `package.json`'s dependencies. A platform that differs gets its own file, as Metro picks files: `client/backtick.web.ts` for the web.

2. **The app records its installed packages on install.** `backtick-installed-packages` prints the installed version of each of the app's dependencies, which the app's `postinstall` writes beside `package.json`, and the build bundles with the app:

   ```json
   // package.json
   {
     "scripts": {
       "postinstall": "backtick-installed-packages > installed-packages.json"
     }
   }
   ```

3. **The app sends its modules.** A runtime's `modules` gives each module in the map its package's version, and `createRuntime` throws as the app starts for a module from a package that isn't a dependency. `runtime.fetch` sends them as `x-backtick-modules`; another transport, such as a GraphQL variable, sends them itself:

   ```ts
   const backtick = createRuntime({
     moduleMap,
     installedPackages,
     origin: "https://api.yourapp.com",
   });
   const variables = { modules: JSON.stringify(backtick.modules) };
   ```

4. **The server bundles for them:**

   ```ts
   const modules = JSON.parse(context.req.header("x-backtick-modules") ?? "{}");
   const { code } = await build({ input, modules });
   ```

   The bundler refuses modules that aren't `{ "specifier": "version" }`, and a screen that imports a module the build doesn't carry. To draw differently for builds that lack a module, or to ask old ones to update, check with `supports` from [`@backtickjs/bundler`](https://github.com/backtickjs/backtick/tree/main/packages/bundler), in a server component: `supports("react-native", ">=0.86")`.

A test draws a screen with a module map of its own, stand-ins included; its modules are that map's, at the versions the app sends: a runtime's `modules`, from the same `installed-packages.json`.

## API

- `cs`: the tag for client scripts. Compiled at build time; throws if called uncompiled.
- `Client<T>`: the type of a script that stands for a `T` on the client.
- `isClientValue`: whether a value is a client value: a script, a client import, a JSX element or `runtime`.
- `Spliceable`: what a server may splice into a script.
- `Spliced<T>`: what a spliceable value becomes on the client (`Client<U>` becomes `U`; arrays and objects map member by member).
- `createImport<T>({ name, from, version })`: an export of a module the client provides, as a value a script can splice.
- `isClientImport`, `ClientImport`: its check and type.
- `Bundle<T>`: a bundle's code, branded with what it runs to. `build` from `@backtickjs/bundler` writes one.
- `BundleResponse<T>`: a `Response` whose `text()` is a `Bundle<T>`: what the bundler's `render` answers, and what `runtime.fetch<T>` is typed to receive.
- `createRuntime({ moduleMap, installedPackages, origin?, fetch? })`: what runs an app's bundles, a `Runtime`. `runtime.modules` is each module it provides at its package's version. `runtime.fetch<T>(url, init?)` is `fetch` with the `x-backtick-modules` header the server bundles for, a `BundleResponse<T>`, as the caller says. `runtime.exec(bundle)` runs a bundle to its value, as a promise, with `require` answered from `moduleMap`; a script runs another bundle with `$runtime.exec`, and the bundles a runtime runs share its cache: what a script makes once, made once per runtime. `runtime.load<T>(input, init?)` fetches the bundle at `input` and runs it, returning its value, or throws a `TypeError` with the status for a response that isn't a bundle; a script does the same with `$runtime.load`. Relative URLs resolve against `origin`, your server's URL. A phone needs it, because unlike a web page it has no address of its own to resolve against. Resolving uses the platform's `URL`, which must follow the URL standard: Expo installs one, but React Native's own doesn't reject or resolve relative URLs correctly. To change how bundles are fetched (adding headers, using another protocol, accepting only some origins, or deciding what a refusal does), pass your own `fetch`. Your `fetch` takes a `Request` and returns a `Response` or a promise of one, as Hono's `app.fetch` does. `runtime.create({ origin?, fetch? })` creates a runtime with the same modules but its own cache; `origin` and `fetch` are its runtime's unless given. A host gives each app it opens its own, at that app's origin.
- `SplicesAs<T>`: `T` as a splice checks it, member by member. Used by the bundler to check its input.
- `createJsxElement`, `isJsxElement`, `JsxElement`, `JsxElementOf`, `ServerComponent`: what a server-side JSX tag evaluates to before bundling, and what a server component answers. Used by the JSX packages' runtimes.
- `create`, `isClientScript`, `ClientScript`, `ScriptModule`, `Param`: the compiled form of a script, written by the compiler and read by the bundler. Not for application code.
- `Plugin`, `TransformHook`: what a plugin module listed in `package.json`'s `backtick.plugins` makes, `{ client, server }`, each a transform hook `(code, id) => { code, map }` as Rollup's `transform` hook. The compiler runs `client` over each script and `server` over the host file's JSX. For writing a framework's plugin, not for application code.

## Related

- [`@backtickjs/bundler`](https://github.com/backtickjs/backtick/tree/main/packages/bundler): runs server components and writes the bundle
- [`@backtickjs/jsx-react`](https://github.com/backtickjs/backtick/tree/main/packages/jsx-react), [`@backtickjs/jsx-react-native`](https://github.com/backtickjs/backtick/tree/main/packages/jsx-react-native), [`@backtickjs/jsx-solid`](https://github.com/backtickjs/backtick/tree/main/packages/jsx-solid): each framework's JSX
- [`@backtickjs/node-plugin`](https://github.com/backtickjs/backtick/tree/main/packages/node-plugin), [`@backtickjs/bun-plugin`](https://github.com/backtickjs/backtick/tree/main/packages/bun-plugin): compile scripts as your server loads them
- [`@backtickjs/tsc`](https://github.com/backtickjs/backtick/tree/main/packages/tsc): type-checks scripts and their splices
- [Quick start](https://backtickjs.dev/docs/)

## License

MIT
