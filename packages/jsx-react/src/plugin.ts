import type { Plugin, TransformHook } from "@backtickjs/core";
import ts from "typescript";

/**
 * React's JSX transform as a build's plugin, written by TypeScript's own
 * `react-jsx` emit: a script's JSX as calls of `react/jsx-runtime`'s `jsx`, a
 * host file's as calls of this package's.
 *
 * Listed in `package.json`: `"backtick": { "plugins": ["@backtickjs/jsx-react/plugin"] }`.
 */
export default function react(): Plugin {
  return reactPlugin("@backtickjs/jsx-react");
}

/**
 * React's JSX transform with a host file's JSX as calls of `jsxImportSource`'s
 * `jsx`, for a package drawing with its own, as `@backtickjs/jsx-react-native`.
 */
export function reactPlugin(jsxImportSource: string): Plugin {
  return {
    client: reactJsx({}),
    // The host file's imports kept as written, as the compiler's own emit
    // keeps them.
    server: reactJsx({ jsxImportSource, verbatimModuleSyntax: true }),
  };
}

function reactJsx(options: ts.CompilerOptions): TransformHook {
  return (code, id) => {
    const { outputText, sourceMapText } = ts.transpileModule(code, {
      fileName: id,
      compilerOptions: {
        ...options,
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
}
