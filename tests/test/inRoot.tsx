import { prelude, type Client, type Spliceable } from "@backtickjs/core";

const cs = prelude`
  import { createRoot } from "solid-js";
`;

/**
 * A value as a value test runs it: in a Solid root, made in client code by
 * Solid's `createRoot`. A `.tsx` file of its own, as only those are compiled
 * by Backtick.
 */
export function inRoot(value: Spliceable): Client<unknown> {
  return cs`createRoot(() => $value)`;
}
