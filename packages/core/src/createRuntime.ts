import type { Bundle, BundleResponse } from "./Bundle.js";

export interface RuntimeOptions {
  // the modules a bundle may require
  readonly moduleMap: Readonly<Record<string, object>>;
  // each package's installed version
  readonly installedPackages: Readonly<Record<string, string>>;
  // sends requests; the global `fetch` by default
  readonly fetch?: (request: Request) => Response | Promise<Response>;
  // your server's URL, which relative URLs resolve against
  readonly origin?: string;
}

/**
 * Runs an app's bundles. Made by `createRuntime`; it may gain members, and
 * its methods don't use `this`.
 */
export interface Runtime {
  /** Each module it provides, at its package's version. */
  readonly modules: Readonly<Record<string, string>>;
  /**
   * Runs `bundle` and returns its value. Throws a `TypeError` for text that
   * isn't a bundle, one that doesn't start with `"use strict";`, as the
   * bundler writes every bundle: an error page, JSON, an empty body.
   */
  exec<T>(bundle: Bundle<T>): Promise<Awaited<T>>;
  /**
   * `fetch`, plus the `x-backtick-modules` header. Its body is typed as a
   * bundle that runs to a `T`, as the caller says: nothing checks it.
   */
  fetch<T = unknown>(
    input: RequestInfo | URL,
    init?: RequestInit,
  ): Promise<BundleResponse<T>>;
  /** Fetches the bundle at `input` and runs it, returning its value. */
  load<T = unknown>(
    input: RequestInfo | URL,
    init?: RequestInit,
  ): Promise<Awaited<T>>;
  /** Creates a runtime with the same modules, `fetch` and origin, but its own cache. */
  create(): Runtime;
}

/**
 * A runtime for an app's bundles. Its bundles share one cache, so a value a
 * script makes once is made once per runtime. `moduleMap` is what its bundles
 * may import, by specifier, as a web page's import map, with modules for
 * values instead of URLs. Throws if a module's package has no version.
 *
 *     import * as React from "react";
 *     import * as JSXRuntime from "react/jsx-runtime";
 *     import * as ReactNative from "react-native";
 *     import installedPackages from "../installed-packages.json";
 *
 *     const runtime = createRuntime({
 *       moduleMap: {
 *         react: React,
 *         "react/jsx-runtime": JSXRuntime,
 *         "react-native": ReactNative,
 *       },
 *       installedPackages,
 *       origin: "https://api.yourapp.com",
 *     });
 *     const screen = await runtime.load<ReactNode>("/");
 */
export function createRuntime(options: RuntimeOptions): Runtime {
  const { moduleMap, installedPackages, origin } = options;
  const cache = new Map<string, unknown>();
  const modules = versionsOf(moduleMap, installedPackages);
  const require = requireFrom(moduleMap, modules);
  const transport = options.fetch ?? ((request) => globalThis.fetch(request));

  // Handed to every bundle it runs, as `module.runtime`: a script's `$runtime`.
  const runtime: Runtime = {
    modules,
    async exec<T>(bundle: Bundle<T>): Promise<Awaited<T>> {
      if (!bundle.startsWith('"use strict";')) {
        throw new TypeError(
          `Not a bundle: it doesn't start with "use strict";. It starts ${JSON.stringify(bundle.slice(0, 80))}.\nCheck that the URL is a Backtick.js route, answered with render.`,
        );
      }
      const module = { exports: {} as unknown, cache, runtime };
      new Function("module", "exports", "require", bundle)(
        module,
        module.exports,
        require,
      );
      return module.exports as Awaited<T>;
    },
    async fetch<T>(input: RequestInfo | URL, init?: RequestInit) {
      const request = new Request(
        typeof input === "string" ? absolute(input, origin) : input,
        init,
      );
      request.headers.set("x-backtick-modules", JSON.stringify(modules));
      return (await transport(request)) as BundleResponse<T>;
    },
    async load<T>(input: RequestInfo | URL, init?: RequestInit) {
      const response = await runtime.fetch<T>(input, init);
      return runtime.exec(await response.text());
    },
    create: () => createRuntime(options),
  };
  return runtime;
}

function absolute(input: string, origin: string | undefined): URL {
  try {
    return new URL(input, origin);
  } catch (error) {
    if (origin !== undefined) {
      throw error;
    }
    throw new TypeError(
      `"${input}" isn't an absolute URL, and this runtime has no origin to resolve it against.\nPass origin to createRuntime: your server's URL.`,
    );
  }
}

// Each module in `moduleMap`, at its package's installed version.
function versionsOf(
  moduleMap: Readonly<Record<string, object>>,
  installedPackages: Readonly<Record<string, string>>,
): Record<string, string> {
  return Object.fromEntries(
    Object.keys(moduleMap).map((specifier) => {
      const version = installedPackages[packageOf(specifier)];
      if (version === undefined) {
        throw new Error(
          `The moduleMap offers ${JSON.stringify(specifier)}, but installedPackages has no version of ${packageOf(specifier)}.\nAdd ${packageOf(specifier)} to package.json's dependencies and reinstall, so postinstall writes it to installed-packages.json.`,
        );
      }
      return [specifier, version];
    }),
  );
}

// The package a module is in: `react` for `react/jsx-runtime`.
function packageOf(specifier: string): string {
  return specifier
    .split("/")
    .slice(0, specifier.startsWith("@") ? 2 : 1)
    .join("/");
}

// A bundle's `require`: the module, and a check that it has the export.
function requireFrom(
  moduleMap: Readonly<Record<string, object>>,
  modules: Readonly<Record<string, string>>,
): (specifier: string, name?: string) => unknown {
  return (specifier, name) => {
    if (!Object.hasOwn(moduleMap, specifier)) {
      throw new Error(
        `The bundle requires "${specifier}", which isn't in the moduleMap the app passes to createRuntime.\nAdd it there for future builds. For builds already out, check \`supports("${specifier}", "*")\` on the server and render a fallback.`,
      );
    }
    const module = moduleMap[specifier];
    if (name !== undefined && !Object.hasOwn(module, name)) {
      const error = new Error(
        `The bundle imports \`${name}\` from "${specifier}", which ${packageOf(specifier)}@${modules[specifier]} doesn't have.\nInstall a version of ${packageOf(specifier)} that has it for future builds. For builds already out, check \`supports("${packageOf(specifier)}", range)\` on the server and render a fallback.`,
      );
      // Named as the server's refusal arrives: the app checks one name.
      error.name = "ClientImportError";
      throw error;
    }
    return module;
  };
}
