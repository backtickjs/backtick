import { UnsupportedModuleError } from "../UnsupportedModuleError.js";
import type { RefuseModule } from "../build.js";
import type { ModuleVersions } from "../moduleVersions.js";

/**
 * For one bundle, refuses a module the client can't run: one it doesn't
 * provide, or one the server's own rule refuses. Each is asked about once.
 */
export function createModuleCheck(
  clientModules: ModuleVersions,
  refuseModule: RefuseModule | undefined,
): (specifier: string) => void {
  const checked = new Set<string>();
  return (specifier) => {
    if (checked.has(specifier)) {
      return;
    }
    if (!Object.hasOwn(clientModules, specifier)) {
      throw new UnsupportedModuleError(
        `The bundle requires "${specifier}", which isn't in the app's moduleMap. Add it there, or check \`supports("${specifier}", "*")\` for builds already out.`,
      );
    }
    const version = clientModules[specifier]!;
    const reason = refuseModule?.({ specifier, version });
    if (reason !== undefined) {
      throw new UnsupportedModuleError(
        `The bundle requires "${specifier}@${version}", refused: ${reason}`,
      );
    }
    checked.add(specifier);
  };
}
