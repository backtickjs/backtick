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

export interface GenerateOptions {
  // A map into the host files, appended to the code as a `data:` URL and
  // returned as `map`. None by default. It carries host files' names and
  // lines, not their content, which stays the server's.
  readonly sourcemap?: boolean;
}

/**
 * What `generate` writes: the bundle, which runs to a `T`, and its map where
 * one was asked for.
 */
export interface Generated<T = unknown> {
  readonly code: Bundle<T>;
  readonly map: string | null;
}

/** What `build` makes of a value that is a `T` on the client, written out by
 * `generate`. */
export interface Build<T = unknown> {
  generate(options?: GenerateOptions): Generated<T>;
}

/**
 * What runs your components and hands back what they drew, shaped as Rollup
 * is: a build, then output from it.
 *
 *     const build = await bundler.build({ input: <Home />, modules });
 *     const { code, map } = build.generate({ sourcemap: true });
 *
 * `code` is the bundle, the body of a function of `module`, `exports` and
 * `require`, whose `module.exports` is the value. A namespace rather than a bare function, so `build`
 * stays a name a caller can give what comes back.
 */
export const bundler = {
  async build<T>({
    input,
    modules,
    refuseImport,
  }: BuildOptions<T>): Promise<Build<T>> {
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
    return {
      generate: ({ sourcemap = false } = {}) => {
        const printed = printBundle(tree);
        const code = printed.code as Bundle<T>;
        const map = printed.map;
        if (!sourcemap) {
          return { code, map: null };
        }
        const url = `data:application/json;charset=utf-8,${encodeURIComponent(map)}`;
        return {
          code: `${code}\n//# sourceMappingURL=${url}` as Bundle<T>,
          map,
        };
      },
    };
  },
};
