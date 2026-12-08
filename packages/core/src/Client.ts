declare const ClientBrand: unique symbol;

/**
 * A client script, as the host holds it: a value the client computes as a
 * `T`. The host can't read the `T`, which doesn't exist until the client runs
 * the script; it can splice the script into another, pass it around, and
 * return it from a server component.
 */
export interface Client<T> {
  readonly [ClientBrand]: T;
}

/**
 * Whether a value is one core brands as a client value: a script, a client
 * import, an element a JSX runtime described, or `runtime`. Checks the brand
 * they share, so a kind added later is one too.
 */
export function isClientValue(value: unknown): value is Client<unknown> {
  return typeof value === "object" && value !== null && "@backtickjs" in value;
}
