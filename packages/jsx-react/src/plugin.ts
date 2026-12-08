import type { Plugin } from "@backtickjs/core";
import ts from "typescript";

/**
 * React's JSX transform as a build's plugin, written by TypeScript's own
 * `react-jsx` emit: a script's JSX as calls of `react/jsx-runtime`'s `jsx`.
 * The server's own JSX is the project's to compile, as it compiles any React
 * server's.
 *
 * Listed in `package.json`: `"backtick": { "plugins": ["@backtickjs/jsx-react/plugin"] }`.
 */
export default function react(): Plugin {
  return {
    client: (code, id) => {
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
    },
  };
}
