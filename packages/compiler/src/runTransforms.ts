import type { TransformHook } from "@backtickjs/core";

/**
 * Code through each transform in turn: what comes out, and each transform's
 * map, the last one's first, as `remapping` chains them.
 */
export function runTransforms(
  code: string,
  id: string,
  transforms: readonly TransformHook[],
): { code: string; maps: string[] } {
  const maps: string[] = [];
  for (const transform of transforms) {
    const compiled = transform(code, id);
    code = compiled.code;
    maps.unshift(compiled.map);
  }
  return { code, maps };
}
