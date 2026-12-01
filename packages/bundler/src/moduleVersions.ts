import semver from "semver";

/**
 * The modules a client provides, by specifier, each at the exact version of
 * the package it comes from: `{ "react/jsx-runtime": "19.2.3" }`.
 */
export type ModuleVersions = Readonly<Record<string, string>>;

/**
 * Whether `value` is `ModuleVersions`: often what a client sent, parsed as it came.
 * Each version must be one, so comparing them can't throw.
 */
export function isModuleVersions(value: unknown): value is ModuleVersions {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    Object.values(value).every(
      (version) =>
        typeof version === "string" && semver.valid(version) !== null,
    )
  );
}
