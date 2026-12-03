import { type BundleResponse, type Client, cs } from "@backtickjs/core";
import { bundler, type RefuseImport } from "./bundler.js";
import { BundlerError, ClientImportError } from "./errors.js";
import { isModuleVersions, type ModuleVersions } from "./moduleVersions.js";

export interface RenderOptions {
  /**
   * Called with each refusal `render` answers, and its request: a request
   * that doesn't say what the app has, an old build without a module a screen
   * imports, a mistake in the server's code. Required, so where refusals
   * go is a choice; `() => {}` drops them.
   */
  readonly onBundlerError: (error: BundlerError, request: Request) => void;
  /** Your rule for imports to refuse: see `RefuseImport`. None by default. */
  readonly refuseImport?: RefuseImport;
}

/**
 * Answers `request` with `input` bundled as CommonJS for the app that sent
 * it, never cached, with `init`'s status and headers. Made by `createRender`.
 */
export type Render = <T>(
  request: Request,
  input: Client<T>,
  init?: ResponseInit,
) => Promise<BundleResponse<T>>;

/**
 * `render`, for a server that speaks the Fetch API's `Request` and
 * `Response`, as Hono, Next.js route handlers and Workers do. CommonJS, on
 * every platform: the app runs it against its own modules.
 *
 *     const render = createRender({ onBundlerError: (error) => console.error(error) });
 *     app.get("/", (c) => render(c.req.raw, <Home />));
 *     return render(c.req.raw, <NotFound />, { status: 404 });
 *
 * What the bundler refuses is answered, after `onBundlerError`, with a bundle
 * that throws it, so the app's `exec` throws an `Error` with its `name` and
 * `message`, never stored: a 400 for a bad `x-backtick-modules` header, a 406
 * for a `ClientImportError` (the app can't run it, so it has to update), and
 * a 500 for anything else the bundler refuses in the server's code. An error a server
 * component throws passes through.
 */
export function createRender({
  onBundlerError,
  refuseImport,
}: RenderOptions): Render {
  return async function render<T>(
    request: Request,
    input: Client<T>,
    init?: ResponseInit,
  ): Promise<BundleResponse<T>> {
    let modules: ModuleVersions;
    try {
      modules = modulesOf(request);
    } catch (error) {
      return refuse(error, 400);
    }
    try {
      const build = await bundler.build({ input, modules, refuseImport });
      const { code } = build.generate();
      // The route's headers win over these.
      const headers = new Headers({
        "content-type": "text/javascript",
        "cache-control": "no-store",
      });
      new Headers(init?.headers).forEach((value, name) =>
        headers.set(name, value),
      );
      return new Response(code, { ...init, headers }) as BundleResponse<T>;
    } catch (error) {
      // The client can't run it (406), or the server's code is wrong (500).
      return refuse(error, error instanceof ClientImportError ? 406 : 500);
    }

    // `error`, heard and answered as a bundle that throws it; anything other
    // than a BundlerError, such as a server component's own, passes through.
    function refuse(error: unknown, status: number) {
      if (!(error instanceof BundlerError)) {
        throw error;
      }
      onBundlerError(error, request);
      return responseThatThrows(error, status, init);
    }
  };
}

// The modules the request says the app provides, from `x-backtick-modules`.
function modulesOf(request: Request): ModuleVersions {
  const header = request.headers.get("x-backtick-modules");
  if (header === null) {
    throw new BundlerError(
      "The request has no x-backtick-modules header. Fetch with runtime.fetch, which sends it.",
    );
  }
  let modules: unknown;
  try {
    modules = JSON.parse(header);
  } catch (error) {
    throw new BundlerError(
      `The x-backtick-modules header isn't JSON: ${(error as SyntaxError).message} Send it with runtime.fetch.`,
      { cause: error },
    );
  }
  if (!isModuleVersions(modules)) {
    throw new BundlerError(
      `The x-backtick-modules header isn't { specifier: version }: ${header.slice(0, 80)}`,
    );
  }
  return modules;
}

// A response whose bundle throws `error`: the route's headers, but never
// stored, whatever it caches, at the refusal's own status.
async function responseThatThrows(
  error: BundlerError,
  status: number,
  init: ResponseInit | undefined,
): Promise<BundleResponse<never>> {
  const { name, message } = error;
  const build = await bundler.build({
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
  return new Response(build.generate().code, {
    status,
    headers,
  }) as BundleResponse<never>;
}
