import { transformSync } from "@babel/core";
import type { TransformHook } from "@backtickjs/core";
import preset from "babel-preset-solid";

/**
 * Solid's compiler as a build's compile step: a script's module, its JSX as
 * Solid's template and DOM code, importing from `solid-js/web`.
 *
 * Listed in `package.json`: `"backtick": { "plugins": ["@backtickjs/jsx-solid/plugin"] }`.
 */
export default function solid(): TransformHook {
  return (code, id) => {
    const result = transformSync(code, {
      filename: id,
      babelrc: false,
      configFile: false,
      sourceMaps: true,
      presets: [[preset, { moduleName: "solid-js/web", generate: "dom" }]],
    })!;
    return { code: result.code!, map: JSON.stringify(result.map) };
  };
}
