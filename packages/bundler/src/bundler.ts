import type { Bundle, Client } from "@backtickjs/core";
import { buildBundle } from "./bundle/buildBundle.js";
import { BundlerError } from "./errors.js";
import { buildingFor } from "./supports.js";
import { isModuleVersions, type ModuleVersions } from "./moduleVersions.js";
import { printBundle } from "./print/printBundle.js";

export interface BuildOptions<T = unknown> {
  // What to bundle: a value the client computes as a `T`, an element or a
  // script. Plain data goes in a script: cs`${value}`.
  readonly input: Client<T>;
  // The modules the client provides, by specifier, each at its package's
  // exact version: left out of the bundle, which requires them. A script's
  // import from any other throws.
  readonly modules: ModuleVersions;
  // Your rule for imports to refuse: see `RefuseImport`. None by default.
  readonly refuseImport?: RefuseImport;
  // `"inline"` appends a map into the host files to `code` as a `data:` URL,
  // and returns it as `map`. `false` by default. It carries host files' names
  // and lines, not their content, which stays the server's.
  readonly sourcemap?: false | "inline";
}

/**
 * Your rule for imports to refuse, given each import a bundle reaches and the
 * client's `version` of its module: return why to refuse it, which throws a
 * `ClientImportError` with that reason, or nothing to allow it.
 *
 *     ({ from, version }) => {
 *       if (from === "react-native-webview" && semver.satisfies(version, "13.2.x")) {
 *         return "react-native-webview 13.2.x has a known security flaw";
 *       }
 *     }
 */
export type RefuseImport = (clientImport: {
  readonly name: string;
  readonly from: string;
  readonly version: string;
}) => string | undefined;

/** What `build` returns: the bundle, which runs to a `T`, and its map. */
export interface BuildResult<T = unknown> {
  readonly code: Bundle<T>;
  /** The source map as JSON; `undefined` unless `sourcemap` is `"inline"`. */
  readonly map?: string;
}

/**
 * Runs your components and returns what they drew as a bundle:
 *
 *     const { code } = await build({ input: <Home />, modules });
 *
 * `code` is the body of a function of `module`, `exports` and `require`,
 * whose `module.exports` is the value.
 */
export async function build<T>({
  input,
  modules,
  refuseImport,
  sourcemap = false,
}: BuildOptions<T>): Promise<BuildResult<T>> {
  if (!isModuleVersions(modules)) {
    throw new BundlerError(
      `The modules aren't { specifier: version }: ${JSON.stringify(modules)?.slice(0, 80)}`,
    );
  }
  // Scripts come compiled for their framework when their host was built, so
  // the bundle is only put together: nothing is compiled or parsed here.
  const tree = await buildingFor(modules, () =>
    buildBundle(input, modules, refuseImport),
  );
  const printed = printBundle(tree);
  if (sourcemap === false) {
    return { code: printed.code as Bundle<T> };
  }
  const url = `data:application/json;charset=utf-8,${encodeURIComponent(printed.map)}`;
  return {
    code: `${printed.code}\n//# sourceMappingURL=${url}` as Bundle<T>,
    map: printed.map,
  };
}
