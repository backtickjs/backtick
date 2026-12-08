import { transformSync } from "@babel/core";
import type { Plugin, TransformHook } from "@backtickjs/core";
import preset from "babel-preset-solid";
import ts from "typescript";

/**
 * Solid's compiler as a build's plugin: a script's JSX as Solid's template and
 * DOM code, importing from `solid-js/web`; a host file's as calls of this
 * package's `jsx`.
 *
 * Listed in `package.json`: `"backtick": { "plugins": ["@backtickjs/jsx-solid/plugin"] }`.
 */
export default function solid(): Plugin {
  return { client: solidDom, server: hostJsx };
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

const hostJsx: TransformHook = (code, id) => {
  const { outputText, sourceMapText } = ts.transpileModule(code, {
    fileName: id,
    compilerOptions: {
      jsx: ts.JsxEmit.ReactJSX,
      jsxImportSource: "@backtickjs/jsx-solid",
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ESNext,
      verbatimModuleSyntax: true,
      sourceMap: true,
    },
  });
  return {
    code: outputText.replace(/\n\/\/# sourceMappingURL=.*$/, ""),
    map: sourceMapText!,
  };
};
