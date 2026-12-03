import type { BundleTree } from "../bundle/buildBundle.js";
import type { ScriptModule } from "@backtickjs/core";
import { requireDeclaration, string } from "./code.js";

const MODULE_ID = "bundle.js";

// A client script by id: its module run, with the app's `require` for the
// modules it imports, and its function, the module's default export. Each id
// is asked for once.
const SCRIPT = `const $script = (id) => {
  const module = { exports: {} };
  $scripts[id](module, module.exports, require);
  return module.exports.default;
};`;

// The runtime that ran this bundle, required of whatever runs it.
const RUNTIME_DECLARATION = `if (module.runtime === undefined) {
  throw new Error("$runtime is missing: run this bundle with createRuntime");
}
const $runtime = module.runtime;`;

// The cache an app's bundles share: each value a script makes once, by key,
// as a module's exports are shared by every chunk that imports it, made by the
// first bundle that needs it: handed by whatever runs the bundle (a runtime
// hands each bundle it runs its own), or the bundle's own.
const CACHED = `const $cached = (key, make) => {
  if (!$cache.has(key)) {
    $cache.set(key, make());
  }
  return $cache.get(key);
};`;
const CACHE = `const $cache = module.cache ?? new Map();\n${CACHED}`;

/**
 * A bundle tree as the body of a function of `module`, `exports` and
 * `require`, whose `module.exports` is the tree's root: the value bundled, as
 * its scripts wrote it.
 *
 * The bundle is its requires, a module table of its scripts, each compiled for
 * its framework when its host was built, and the root. Whatever runs it hands
 * it `require`, as a React Native app does for the packages it was built
 * with.
 *
 * `withMap` also writes its map into the host files its scripts were written
 * in: an index map, each script's own map a section where the script stands.
 * What the bundler wrote around the scripts maps to nothing, since no source
 * wrote it.
 */
export function printBundle(
  tree: BundleTree,
  withMap: boolean,
): { code: string; map?: string } {
  const { imports } = tree;
  const module = new ModuleWriter(withMap);
  module.line("// @backtickjs");
  module.line('"use strict";');
  for (const { from, name, local } of imports.locals.values()) {
    module.line(requireDeclaration(from, name, local));
  }
  if (imports.runtime) {
    module.line(RUNTIME_DECLARATION);
  }
  // Each script a module table's entry, as webpack's and Metro's are: its body
  // under its id, run by `$script`. The modules they import are the app's.
  module.line("const $scripts = {");
  for (const [, entry] of tree.modules) {
    module.write(`${string(entry.id)}: `);
    module.script(entry);
    module.line(",");
  }
  module.line("};");
  module.line(SCRIPT);
  module.line(CACHE);
  for (const [label, entry] of tree.modules) {
    module.line(`const ${label} = $script(${string(entry.id)});`);
  }
  for (const [label, code, key] of tree.constants) {
    module.line(
      key === undefined
        ? `const ${label} = ${code};`
        : `const ${label} = $cached(${string(key)}, () => ${code});`,
    );
  }
  // Parenthesized, so a root that is a function isn't a declaration.
  module.write(`module.exports = (${tree.root});`);

  return withMap
    ? { code: module.code, map: module.map() }
    : { code: module.code };
}

// The module's code as it is written, and, when asked, a map of the scripts
// in it.
class ModuleWriter {
  code = "";
  #line = 0;
  #column = 0;
  #sections: { offset: { line: number; column: number }; map: object }[] = [];
  readonly #withMap: boolean;

  constructor(withMap: boolean) {
    this.#withMap = withMap;
  }

  write(text: string): void {
    this.code += text;
    if (!this.#withMap) {
      return;
    }
    const lines = text.split("\n");
    if (lines.length > 1) {
      this.#line += lines.length - 1;
      this.#column = lines[lines.length - 1]!.length;
    } else {
      this.#column += text.length;
    }
  }

  line(text: string): void {
    this.write(`${text}\n`);
  }

  // A script's code, its map a section of the module's where it starts.
  script({ code, map }: ScriptModule): void {
    if (!this.#withMap) {
      this.write(code);
      return;
    }
    this.#sections.push({
      offset: { line: this.#line, column: this.#column },
      map: JSON.parse(map) as object,
    });
    this.write(code);
  }

  // An index map: each script's own map, at its offset, decoded by no one here.
  map(): string {
    return JSON.stringify({
      version: 3,
      file: MODULE_ID,
      sections: this.#sections,
    });
  }
}
