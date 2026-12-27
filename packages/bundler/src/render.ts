import { type BundleResponse, type Client, cs } from "@backtickjs/core";
import { build, type RefuseModule } from "./build.js";
import { UnsupportedModuleError } from "./UnsupportedModuleError.js";
import { isModuleVersions, type ModuleVersions } from "./moduleVersions.js";

export interface RenderOptions {
  /**
   * The modules the client that sent `request` provides. By default, those
   * the `x-backtick-modules` header `runtime.fetch` sends lists. What it
   * throws refuses the request with a 400.
   *
   *     getModules: (request) => {
   *       const modules = builds.get(request.headers.get("x-build-id"));
   *       if (modules === undefined) {
   *         throw new Error("Unknown build: update the app.");
   *       }
   *       return modules;
   *     }
   */
  readonly getModules?: (
    request: Request,
  ) => ModuleVersions | Promise<ModuleVersions>;
  /**
   * Called, and awaited, before each refusal: a 400 or a 406. Nothing is
   * thrown on the server, so this is where it sees one. Logs one line by default.
   */
  readonly onRefusal?: (error: Error, request: Request) => unknown;
  /**
   * Return a reason to refuse a module the app shouldn't run. The app gets a
   * 406 bundle that throws an `UnsupportedModuleError` with it, for its error boundary.
   */
  readonly refuseModule?: RefuseModule;
}

/** Answers `request` with `input` bundled for the app that sent it, with `init`'s status and headers, `no-store` by default. */
export type Render = <T>(
  request: Request,
  input: Client<T>,
  init?: ResponseInit,
) => Promise<BundleResponse<T>>;

/**
 * Makes `render`, for Fetch API servers such as Hono, Next.js and Workers.
 *
 *     const render = createRender();
 *     app.get("/", (c) => render(c.req.raw, <Home />));
 *
 * A request it can't serve a screen for is refused with a bundle that throws
 * when the app loads it: a 400 for what `getModules` throws, such as for a
 * bad `x-backtick-modules` header, a 406 for an `UnsupportedModuleError`. The
 * server's own errors are thrown.
 */
export function createRender({
  getModules = modulesFromHeader,
  onRefusal = logRefusal,
  refuseModule,
}: RenderOptions = {}): Render {
  return async function render<T>(
    request: Request,
    input: Client<T>,
    init?: ResponseInit,
  ): Promise<BundleResponse<T>> {
    let modules: ModuleVersions;
    try {
      modules = await getModules(request);
    } catch (error) {
      return refuse(
        error instanceof Error ? error : new Error(String(error)),
        400,
      );
    }
    try {
      const { code } = await build({ input, modules, refuseModule });
      // The route's headers win over these.
      const headers = new Headers(init?.headers);
      if (!headers.has("content-type")) {
        headers.set("content-type", "text/javascript");
      }
      if (!headers.has("cache-control")) {
        headers.set("cache-control", "no-store");
      }
      return new Response(code, { ...init, headers }) as BundleResponse<T>;
    } catch (error) {
      if (error instanceof UnsupportedModuleError) {
        return refuse(error, 406);
      }
      throw error;
    }

    // Not `...init`: a refusal has its own status, and is never stored.
    async function refuse(
      error: Error,
      status: 400 | 406,
    ): Promise<BundleResponse<never>> {
      await onRefusal(error, request);
      const { name, message } = error;
      const { code } = await build({
        input: cs`(() => {
          const error = new Error($message);
          error.name = $name;
          throw error;
        })()`,
        modules: {},
      });
      const headers = new Headers(init?.headers);
      headers.set("content-type", "text/javascript");
      headers.set("cache-control", "no-store");
      return new Response(code, {
        status,
        headers,
      }) as BundleResponse<never>;
    }
  };
}

// The modules the app says it has.
function modulesFromHeader(request: Request): ModuleVersions {
  const header = request.headers.get("x-backtick-modules");
  if (header === null) {
    throw new Error(
      "The request has no x-backtick-modules header. Fetch with runtime.fetch, which sends it.",
    );
  }
  let modules: unknown;
  try {
    modules = JSON.parse(header);
  } catch (error) {
    throw new Error(
      `The x-backtick-modules header isn't JSON: ${(error as SyntaxError).message} Send it with runtime.fetch.`,
      { cause: error },
    );
  }
  if (!isModuleVersions(modules)) {
    throw new Error(
      `The x-backtick-modules header isn't { specifier: version }: ${header.slice(0, 80)}`,
    );
  }
  return modules;
}

function logRefusal(error: Error, request: Request) {
  const path = new URL(request.url).pathname;
  console.error(`${path}: ${error.message}`);
}
