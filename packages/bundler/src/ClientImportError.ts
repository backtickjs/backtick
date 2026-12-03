/** A client import the client can't run; `render` answers it with a 406. */
export class ClientImportError extends Error {
  override name = "ClientImportError";
}
