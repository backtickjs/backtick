import type { ClientImport } from "@backtickjs/core";

/**
 * What the bundler throws when it refuses its input, such as a value it can't
 * splice. An error a server component throws passes through unchanged.
 * `render` answers it, as a bundle that throws it.
 */
export class BundlerError extends Error {
  override name: string = "BundlerError";
}

/**
 * A client import the client can't run: its module isn't one the client
 * provides. The client can't change, so the server draws it something else:
 * it catches this to answer differently, or branches with `supports` before
 * drawing. `render` answers it with a 406.
 */
export class ClientImportError extends BundlerError {
  override name = "ClientImportError";

  constructor(readonly clientImport: ClientImport<unknown>) {
    const { from, name } = clientImport;
    super(
      [
        `The bundle imports \`${name}\` from "${from}", which isn't in the moduleMap the app passes to createRuntime.`,
        `Add it there for future builds. For builds already out, check \`supports("${from}", "*")\` and render a fallback.`,
      ].join("\n"),
    );
  }
}
