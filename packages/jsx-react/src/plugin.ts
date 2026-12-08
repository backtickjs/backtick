import type { Plugin, TransformHook } from "@backtickjs/core";
import ts from "typescript";

/**
 * React's JSX transform as a build's plugin: a script's module, its JSX as
 * calls of `react/jsx-runtime`'s `jsx`, written by TypeScript's own
 * `react-jsx` emit.
 *
 * Listed in `package.json`: `"backtick": { "plugins": ["@backtickjs/jsx-react/plugin"] }`.
 */
export default function react(): Plugin {
  return { client: reactJsx };
}

const reactJsx: TransformHook = (code, id) => {
  const { outputText, sourceMapText } = ts.transpileModule(code, {
    fileName: id,
    compilerOptions: {
      jsx: ts.JsxEmit.ReactJSX,
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ESNext,
      sourceMap: true,
    },
  });
  return {
    code: outputText.replace(/\n\/\/# sourceMappingURL=.*$/, ""),
    map: sourceMapText!,
  };
};
