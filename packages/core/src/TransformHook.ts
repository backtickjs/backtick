/**
 * A framework's compile step for each script, as Rollup's `transform` hook
 * is: a module in, the module it compiles to out, with its map into the module
 * it was given. Synchronous, as a TypeScript transformer is. What a plugin
 * module's default export makes.
 *
 * Listed in a project's `package.json`: `"backtick": { "plugins": ["@backtickjs/jsx-solid/plugin"] }`.
 */
export type TransformHook = (
  code: string,
  id: string,
) => { code: string; map: string };
