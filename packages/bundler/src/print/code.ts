import type { ClientImport } from "@backtickjs/core";
import { UnsupportedModuleError } from "../UnsupportedModuleError.js";
import type { RefuseModule } from "../build.js";
import type { ModuleVersions } from "../moduleVersions.js";

// What a bundle is written as, and the one place its conventions live: how a
// name is written, how a literal escapes, and how an element is written as JSX
// for the framework's compiler. Everything is code, as a string.

const IDENTIFIER = /^[A-Za-z_$][A-Za-z0-9_$]*$/;

/**
 * What a bundle imports, keyed by specifier and export, each bound once; and
 * the modules it may import them from, which the client provides, by version.
 */
export interface BundleImports {
  readonly locals: Map<string, { from: string; name: string; local: string }>;
  readonly clientModules: ModuleVersions;
  readonly refuseModule: RefuseModule | undefined;
  // the modules the client can run, by specifier, each asked about once
  readonly checked: Set<string>;
  // whether a script reads the runtime that ran the bundle, `$runtime`
  runtime: boolean;
}

export function createBundleImports(
  clientModules: ModuleVersions,
  refuseModule?: RefuseModule,
): BundleImports {
  return {
    locals: new Map(),
    clientModules,
    refuseModule,
    checked: new Set(),
    runtime: false,
  };
}

// A string, as a literal: `<` escaped, so no `</script>` or `<!--` appears
// when the bundle is inlined in a page, and the line and paragraph separators,
// which JSON leaves bare and not every engine reads inside a string.
export function string(value: string): string {
  return JSON.stringify(value).replace(
    /[<\u2028\u2029]/g,
    (unit) => `\\u${unit.charCodeAt(0).toString(16).padStart(4, "0")}`,
  );
}

export function literal(
  value: string | number | bigint | boolean | null | undefined,
): string {
  if (typeof value === "string") {
    return string(value);
  }
  if (typeof value === "number") {
    // `String` writes NaN and the infinities by name, but -0 as "0".
    return Object.is(value, -0) ? "-0" : String(value);
  }
  if (typeof value === "bigint") {
    return `${value}n`;
  }
  return String(value);
}

export function call(callee: string, args: readonly string[]): string {
  return `${callee}(${args.join(", ")})`;
}

// The body in parentheses, so one that is an object literal is not read as a
// block.
export function arrow(params: readonly string[], body: string): string {
  return `(${params.join(", ")}) => (${body})`;
}

export function array(elements: readonly string[]): string {
  return `[${elements.join(", ")}]`;
}

/** An object literal, each key bare where it can be and a string where not. */
export function object(
  entries: readonly (readonly [string, string])[],
): string {
  const members = entries.map(([key, value]) => `${member(key)}: ${value}`);
  return `{ ${members.join(", ")} }`;
}

// A key as an object literal writes it. `__proto__`, bare or quoted, would set
// the object's prototype instead, so a key a user may have chosen is computed,
// which makes it the object's own.
function member(key: string): string {
  if (key === "__proto__") {
    return `[${string(key)}]`;
  }
  return IDENTIFIER.test(key) ? key : string(key);
}

/**
 * Refuses a module the client can't run: one it doesn't provide, or one the
 * server's own rule refuses.
 */
export function checkModule(
  { clientModules, refuseModule, checked }: BundleImports,
  specifier: string,
): void {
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
}

/** An export of a module the client provides, imported by the bundle. */
export function bindImport(
  imports: BundleImports,
  clientImport: ClientImport<unknown>,
): string {
  const { from, name } = clientImport;
  const key = `${from}\0${name}`;
  let entry = imports.locals.get(key);
  if (entry === undefined) {
    checkModule(imports, from);
    entry = { from, name, local: `$i${imports.locals.size}` };
    imports.locals.set(key, entry);
  }
  return entry.local;
}

// An import of one export, or the namespace (`*`), by its local name, as a
// bundle writes it: `const { name: local } = require(…);`.
export function requireDeclaration(
  from: string,
  name: string,
  local: string,
): string {
  if (name === "*") {
    return `const ${local} = require(${string(from)});`;
  }
  const exported = IDENTIFIER.test(name) ? name : string(name);
  return `const { ${exported}: ${local} } = require(${string(from)});`;
}
