/** What the bundler throws when it refuses its input; `render` answers it with a 500, or a 400 for a bad request. */
export class BundlerError extends Error {
  override name: string = "BundlerError";
}

/** A client import the client can't run; `render` answers it with a 406. */
export class ClientImportError extends BundlerError {
  override name = "ClientImportError";
}
