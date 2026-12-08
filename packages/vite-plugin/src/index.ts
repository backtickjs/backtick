import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { compileFile, transformsFrom } from "@backtickjs/compiler";
import type { TransformHook } from "@backtickjs/core";
import ts from "typescript";
import type { Plugin } from "vite";

/**
 * Use it in `vite.config.ts`, before the framework's own plugin, which
 * compiles the rest of each file, its JSX:
 *
 * ```ts
 * plugins: [
 *   backtick(),
 *   solid({ solid: { moduleName: "@backtickjs/jsx-solid/jsx-runtime" } }),
 * ]
 * ```
 *
 * The framework's compile steps for scripts are the project's, named in its
 * `package.json`:
 *
 * ```json
 * "backtick": { "plugins": ["@backtickjs/jsx-solid/plugin"] }
 * ```
 */
export default function backtick(): Plugin {
  let root = process.cwd();
  let transforms: readonly TransformHook[] = [];
  return {
    name: "backtick",
    // Before the framework's plugin, which would compile the JSX in a script.
    enforce: "pre",
    configResolved(config) {
      root = config.root;
      const packageJson = path.join(root, "package.json");
      transforms = transformsFrom(
        readFileSync(packageJson, "utf8"),
        createRequire(packageJson),
      );
    },
    transform(code, id) {
      // The project's own TypeScript, not what it installed; an id's query,
      // as `?v=`, isn't the file's.
      const file = id.split("?", 1)[0]!;
      if (!/\.tsx?$/.test(file) || file.includes("/node_modules/")) {
        return null;
      }
      const fileName =
        path.relative(root, file).split(path.sep).join("/") || file;
      return compileFile(ts, fileName, code, { transforms });
    },
  };
}
