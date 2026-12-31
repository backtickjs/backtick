import type { Bundle, BundleResponse } from "./Bundle.js";

export interface RuntimeOptions {
  /** The modules a bundle may require. */
  readonly moduleMap: Readonly<Record<string, object>>;
  /** Each package's installed version. */
  readonly installedPackages: Readonly<Record<string, string>>;
  /** Sends each request, as Hono's `app.fetch` does: the global `fetch` by default. */
  readonly fetch?: (request: Request) => Response | Promise<Response>;
  /** Your server's URL, which relative URLs resolve against. */
  readonly origin?: string;
}

/**
 * Runs an app's bundles. Made by `createRuntime`; it may gain members, and
 * its methods don't use `this`.
 */
export interface Runtime {
  /** Each module it provides, at its package's version. */
  readonly modules: Readonly<Record<string, string>>;
  /** Your server's URL, as passed to `createRuntime`. */
  readonly origin: string | undefined;
  /**
   * Runs `bundle` and returns its value, as it is: a promise if its root is
   * one. Throws a `TypeError` for text that isn't valid JavaScript, such as
   * an error page or JSON.
   */
  exec<T>(bundle: Bundle<T>): T;
  /**
   * `fetch`, plus the `x-backtick-modules` header. Its body is typed as a
   * bundle that runs to a `T`, as the caller says: nothing checks it.
   */
  fetch<T = unknown>(
    input: RequestInfo | URL,
    init?: RequestInit,
  ): Promise<BundleResponse<T>>;
  /**
   * Fetches the bundle at `input` and runs it, returning its value. Throws a
   * `TypeError` with the status for a response that isn't a bundle.
   */
  load<T = unknown>(
    input: RequestInfo | URL,
    init?: RequestInit,
  ): Promise<Awaited<T>>;
  /**
   * Creates a runtime with the same modules but its own cache; `origin` and
   * `fetch` are this runtime's unless given.
   */
  create(overrides?: {
    readonly fetch?: (request: Request) => Response | Promise<Response>;
    readonly origin?: string;
  }): Runtime;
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
  const require = requireFrom(moduleMap);
  const transport = options.fetch ?? ((request) => globalThis.fetch(request));

  // Handed to every bundle it runs, as `module.runtime`: a script's `$runtime`.
  const runtime: Runtime = {
    modules,
    origin,
    exec<T>(bundle: Bundle<T>): T {
      // Only a prefix, so the bundler can add to the line later.
      if (!bundle.startsWith("// @backtickjs")) {
        throw new TypeError(
          'Not a bundle: it doesn\'t start with "// @backtickjs".',
        );
      }
      let run: (...args: unknown[]) => void;
      try {
        run = new Function(
          "module",
          "exports",
          "require",
          bundle,
        ) as typeof run;
      } catch (error) {
        throw new TypeError(
          `The bundle isn't valid JavaScript: ${JSON.stringify(bundle.slice(0, 80))}`,
          { cause: error },
        );
      }
      const module = { exports: {} as unknown, cache, runtime };
      run(module, module.exports, require);
      return module.exports as T;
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
      const text = await response.text();
      if (!text.startsWith("// @backtickjs")) {
        throw new TypeError(
          `Not a bundle: the server answered ${response.status}.`,
        );
      }
      return runtime.exec(text as Bundle<T>);
    },
    create: (overrides) => {
      return createRuntime({
        ...options,
        origin: overrides?.origin ?? options.origin,
        fetch: overrides?.fetch ?? options.fetch,
      });
    },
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
      `Can't resolve "${input}": pass origin to createRuntime.`,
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
          `The moduleMap offers ${JSON.stringify(specifier)}, but installedPackages has no version of ${packageOf(specifier)}. Add ${packageOf(specifier)} to package.json and reinstall.`,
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

// A bundle's `require`, answered from `moduleMap`.
function requireFrom(
  moduleMap: Readonly<Record<string, object>>,
): (specifier: string) => unknown {
  return (specifier) => {
    if (!Object.hasOwn(moduleMap, specifier)) {
      throw new Error(
        `The bundle requires "${specifier}", which isn't in the moduleMap. Add it to the moduleMap you pass to createRuntime.`,
      );
    }
    return moduleMap[specifier];
  };
}
