/**
 * A framework's compile step, as Rollup's `transform` hook is: a module in,
 * the module it compiles to out, with its map into the module it was given.
 * Synchronous, as a TypeScript transformer is. A `Plugin` holds them.
 */
export type TransformHook = (
  code: string,
  id: string,
) => { code: string; map: string };
