/**
 * What the bundler throws when it refuses its input, such as a value it can't
 * splice. An error a server component throws passes through unchanged.
 * `render` answers it, as a bundle that throws it.
 */
export class BundlerError extends Error {
  override name: string = "BundlerError";
}

/**
 * A script's import from a module the client doesn't provide: `imported` from
 * `from`. The client can't change, so the server draws it something else: it
 * catches this to answer differently, or branches with `supports` before
 * drawing.
 */
export class MissingModuleError extends BundlerError {
  override name = "MissingModuleError";

  constructor(
    readonly from: string,
    readonly imported: string,
  ) {
    super(
      [
        `The bundle imports \`${imported}\` from "${from}", which isn't in the moduleMap the app passes to createRuntime.`,
        `Add it there for future builds. For builds already out, check \`supports("${from}", "*")\` and render a fallback.`,
      ].join("\n"),
    );
  }
}
