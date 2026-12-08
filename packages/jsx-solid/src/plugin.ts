import { transformSync } from "@babel/core";
import type { Plugin, TransformHook } from "@backtickjs/core";
import preset from "babel-preset-solid";

/**
 * Solid's compiler as a build's plugin: a script's JSX as Solid's template and
 * DOM code, importing from `solid-js/web`; a host file's as Solid's server
 * rendering, importing from this package's `jsx-runtime`.
 *
 * Listed in `package.json`: `"backtick": { "plugins": ["@backtickjs/jsx-solid/plugin"] }`.
 */
export default function solid(): Plugin {
  return { client: solidDom, server: solidSsr };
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

const solidSsr: TransformHook = (code, id) => {
  const result = transformSync(code, {
    filename: id,
    babelrc: false,
    configFile: false,
    sourceMaps: true,
    presets: [
      [
        preset,
        { moduleName: "@backtickjs/jsx-solid/jsx-runtime", generate: "ssr" },
      ],
    ],
  })!;
  return { code: result.code!, map: JSON.stringify(result.map) };
};
