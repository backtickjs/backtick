# @backtickjs/vite-plugin

Compiles a Backtick.js project's `cs` client scripts in a Vite build. It runs before your framework's own Vite plugin, which compiles the rest of each file, its JSX, as it would without Backtick.js.

## Install

```sh
npm install -D @backtickjs/vite-plugin typescript
```

Requires Vite 8 and TypeScript 6.

## Usage

In `vite.config.ts`, add it before your framework's plugin. For Solid, point Solid's compiler at `@backtickjs/jsx-solid`'s runtime, so a server component's element is drawn as Backtick.js draws one:

```ts
import backtick from "@backtickjs/vite-plugin";
import { defineConfig } from "vite";
import solid from "vite-plugin-solid";

export default defineConfig({
  plugins: [
    backtick(),
    solid({ solid: { moduleName: "@backtickjs/jsx-solid/jsx-runtime" } }),
  ],
});
```

What it does:

- Compiles every `.ts` and `.tsx` file outside `node_modules`, each with the `tsconfig.json` nearest to it, its JSX as that config says: Solid's left as written with `"jsx": "preserve"`.
- Compiles each `cs` script with the framework plugins named in `package.json` (below). A script the compiler refuses fails the build.
- Hands Vite each file's source map.

## Configuration

Name your framework's compile steps in the project's `package.json`:

```json
{
  "backtick": {
    "plugins": ["@backtickjs/jsx-solid/plugin"]
  }
}
```

The steps are loaded once, when Vite resolves its config, with the project's own `require`, from Vite's `root`.

## Notes

- The plugin compiles; it doesn't type-check. Run [`backtick-tsc`](https://github.com/backtickjs/backtick/tree/main/packages/tsc) for that.

## Related

- [`@backtickjs/node-plugin`](https://github.com/backtickjs/backtick/tree/main/packages/node-plugin): the same for Node, without a build
- [`@backtickjs/bun-plugin`](https://github.com/backtickjs/backtick/tree/main/packages/bun-plugin): the same for Bun
- [Quick start](https://backtickjs.dev/docs/)

## License

MIT
