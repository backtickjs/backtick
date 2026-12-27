/** A module the client can't run; `render` answers it with a 406. */
export class UnsupportedModuleError extends Error {
  override name = "UnsupportedModuleError";
}
