import { transformSync } from "@babel/core";
import type { Plugin, TransformHook } from "@backtickjs/core";
import preset from "babel-preset-solid";

/**
 * Solid's compiler as a build's plugin: a script's JSX as Solid's template and
 * DOM code, importing from `solid-js/web`. The server's own JSX is the
 * project's to compile, with Solid's compiler, as it compiles any Solid
 * server's, from this package's `jsx-runtime` (its `moduleName`).
 *
 * Listed in `package.json`: `"backtick": { "plugins": ["@backtickjs/jsx-solid/plugin"] }`.
 */
export default function solid(): Plugin {
  return { client: solidDom };
}

const solidDom: TransformHook = (code, id) => {
  const result = transformSync(code, {
    filename: id,
    babelrc: false,
    configFile: false,
    sourceMaps: true,
    presets: [[preset, { moduleName: "solid-js/web", generate: "dom" }]],
  })!;
  return { code: result.code!, map: JSON.stringify(result.map) };
};
