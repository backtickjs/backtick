import type { Client } from "./Client.js";
import type { Runtime } from "./createRuntime.js";

/**
 * In a script, `$runtime`: the runtime that ran the bundle, to fetch and run
 * other bundles as the app does. Only `createRuntime` provides one: it's
 * undefined in a bundle a page runs with its own few lines.
 */
export interface ClientRuntime extends Client<Runtime> {
  readonly "@backtickjs": "ClientRuntime";
}

export const runtime: Client<Runtime> = {
  "@backtickjs": "ClientRuntime",
} as unknown as ClientRuntime;

export function isClientRuntime(value: unknown): value is ClientRuntime {
  return (
    typeof value === "object" &&
    value !== null &&
    "@backtickjs" in value &&
    value["@backtickjs"] === "ClientRuntime"
  );
}
