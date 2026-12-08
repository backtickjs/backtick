import type { Plugin } from "@backtickjs/core";
import type ts from "typescript";
import { runTransforms } from "./runTransforms.js";
import { scriptTransformer } from "./scriptTransformer.js";

export interface TranspileOptions {
  readonly fileName: string;
  readonly sourceText: string;
  readonly plugins?: readonly Plugin[];
  /** See `ScriptTransformerOptions.sourceName`. */
  readonly sourceName?: (fileName: string) => string;
  readonly addDiagnostic?: (diagnostic: ts.Diagnostic) => void;
}

/**
 * One standalone file, run through `scriptTransformer`.
 *
 * The options are here because a file standing alone has nobody to ask for
 * them. Everywhere a project is being built there is a `tsconfig.json` and the
 * `tsc` and Bun plugins read the user's; this is the other case — one source,
 * no project — which is what both an e2e fixture and a playground example are.
 * They have to be compiled the same way for either to say anything about the
 * other, and one exported function is how that stays true.
 *
 * `verbatimModuleSyntax` is the load-bearing option. Without it TypeScript
 * elides an import the source does not appear to use — `state`, where the
 * source says `$state` inside a template — while the `params` the transform
 * writes still names it, and what comes out throws `state is not defined`.
 *
 * What comes back is a module: the imports are still imports, because the
 * transform writes references to them that TypeScript has not seen and so
 * cannot rewrite. A caller that needs something runnable without a module
 * loader transpiles this again, to `require`/`exports`, in a second pass.
 *
 * Its JSX is left as JSX for the plugins' server hooks: which framework a file
 * draws with is not something a compiler knows.
 */
export function transpile(
  ts: typeof import("typescript"),
  {
    fileName,
    sourceText,
    plugins = [],
    sourceName,
    addDiagnostic,
  }: TranspileOptions,
): string {
  const { outputText } = ts.transpileModule(sourceText, {
    fileName,
    compilerOptions: {
      target: ts.ScriptTarget.ESNext,
      module: ts.ModuleKind.ESNext,
      jsx: ts.JsxEmit.Preserve,
      sourceMap: false,
      verbatimModuleSyntax: true,
    },
    transformers: {
      before: [scriptTransformer(ts, addDiagnostic, { sourceName, plugins })],
    },
  });
  return runTransforms(
    outputText,
    fileName,
    plugins.map(({ server }) => server),
  ).code;
}
