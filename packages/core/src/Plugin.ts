import type { TransformHook } from "./TransformHook.js";

/**
 * A framework's plugin, what a plugin module's default export makes: its
 * transform hooks, `client` over each script and `server` over the host file,
 * given its JSX as JSX.
 *
 * Listed in a project's `package.json`: `"backtick": { "plugins": ["@backtickjs/jsx-solid/plugin"] }`.
 */
export interface Plugin {
  readonly client?: TransformHook;
  readonly server?: TransformHook;
}
