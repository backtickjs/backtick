import type { TransformHook } from "@backtickjs/core";
import type ts from "typescript";
import { scriptTransformer } from "./scriptTransformer.js";

// A loader's compile of one file, as a runtime runs it: Node's, Bun's. The
// loader reads the file and loads what comes back; this does the rest, the
// same way for every runtime.

/**
 * The transforms of the plugins a project names in its `package.json`, each
 * made with the project's own `require`:
 *
 * ```json
 * "backtick": { "plugins": ["@backtickjs/jsx-react/plugin"] }
 * ```
 */
export function transformsFrom(
  packageJson: string,
  require: (specifier: string) => unknown,
): TransformHook[] {
  const { backtick } = JSON.parse(packageJson) as {
    backtick?: { plugins?: readonly string[] };
  };
  return (backtick?.plugins ?? []).map((specifier) =>
    // Its default export makes the plugin, as a Babel preset's does.
    (require(specifier) as { default: () => TransformHook }).default(),
  );
}

export interface CompileFileOptions {
  /** The framework's transforms, as `transformsFrom` makes them. */
  readonly transforms: readonly TransformHook[];
  /** Transforms run after Backtick.js's, as a runtime needs its own. */
  readonly before?: readonly ts.TransformerFactory<ts.SourceFile>[];
}

/** A compiled file, and its source map, sources included. */
export interface CompiledFile {
  readonly code: string;
  readonly map: string;
}

/**
 * A TypeScript file, its `cs` scripts included, as an ES module and its
 * source map, compiled with the `tsconfig.json` nearest it, as `tsc`
 * and editors find one, so an app and its server can each have their own.
 * Throws the compiler's errors: a refused script is emitted with `null` where
 * its code was, so it must not load.
 */
export function compileFile(
  ts: typeof import("typescript"),
  fileName: string,
  source: string,
  { transforms, before = [] }: CompileFileOptions,
): CompiledFile {
  const diagnostics: ts.Diagnostic[] = [];
  const { outputText, sourceMapText } = ts.transpileModule(source, {
    fileName,
    compilerOptions: compilerOptionsFor(ts, directoryOf(fileName)),
    transformers: {
      before: [
        scriptTransformer(ts, (diagnostic) => diagnostics.push(diagnostic), {
          transforms,
        }),
        ...before,
      ],
    },
  });

  const errors = diagnostics.filter(
    (diagnostic) => diagnostic.category === ts.DiagnosticCategory.Error,
  );
  if (errors.length > 0) {
    throw new Error(
      ts.formatDiagnostics(errors, {
        getCanonicalFileName: (name) => name,
        getCurrentDirectory: () => ts.sys.getCurrentDirectory(),
        getNewLine: () => "\n",
      }),
    );
  }
  return {
    code: outputText.replace(/\n\/\/# sourceMappingURL=.*$/, ""),
    map: sourceMapText!,
  };
}

// Read once per config, however many files share it.
const optionsByConfig = new Map<string, ts.CompilerOptions>();

function compilerOptionsFor(
  ts: typeof import("typescript"),
  directory: string,
): ts.CompilerOptions {
  const configPath =
    ts.findConfigFile(directory, ts.sys.fileExists, "tsconfig.json") ?? "";
  let options = optionsByConfig.get(configPath);
  if (options === undefined) {
    let fromConfig: ts.CompilerOptions = {};
    if (configPath !== "") {
      const { config } = ts.readConfigFile(configPath, ts.sys.readFile);
      // Parsed whole, so `extends` is followed, as `tsc` follows it.
      fromConfig = ts.parseJsonConfigFileContent(
        config,
        ts.sys,
        directoryOf(configPath),
      ).options;
    }
    // Where `tsc` would write its output says nothing about a file compiled
    // where it loads, but a source map written with it names the file relative
    // to that output, and a runtime resolves the name relative to the file.
    const {
      outDir: _outDir,
      outFile: _outFile,
      rootDir: _rootDir,
      sourceRoot: _sourceRoot,
      mapRoot: _mapRoot,
      ...compiling
    } = fromConfig;
    options = {
      // The config's to change: its target sets semantics, as class fields'.
      target: ts.ScriptTarget.ESNext,
      ...compiling,
      // The loader's: it loads an ES module, and its source map.
      module: ts.ModuleKind.ESNext,
      sourceMap: true,
      inlineSourceMap: false,
      inlineSources: true,
    };
    optionsByConfig.set(configPath, options);
  }
  return options;
}

// A path's directory, by `/` or `\`, without Node's `path`.
function directoryOf(path: string): string {
  const end = Math.max(path.lastIndexOf("/"), path.lastIndexOf("\\"));
  return end === -1 ? "." : path.slice(0, end);
}
