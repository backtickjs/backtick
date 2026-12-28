import assert from "node:assert";
import { describe, it } from "node:test";
import { transpile } from "@backtickjs/compiler";
import ts from "typescript";

describe("a script's module", () => {
  it("is declared once after the imports, and shared by every run", () => {
    const code = transpile(
      ts,
      "host.tsx",
      [
        `import { cs } from "@backtickjs/core";`,
        `export function row(label: string) {`,
        "  return cs`<li>{$label}</li>`;",
        `}`,
      ].join("\n"),
      "@backtickjs/core",
    );
    const lines = code.split("\n");
    const declared = lines.findIndex((line) => line === "const $module_1 = {");
    assert.ok(declared > lines.findIndex((line) => line.startsWith("import ")));
    assert.ok(
      declared <
        lines.findIndex((line) => line.startsWith("export function row")),
    );
    assert.match(code, /params: \[\{ kind: "splice", bindings: \[\] \}\]/);
    assert.match(code, /return cs\.create\(\$module_1, \[label\]\);/);
  });

  it("has a name the host file doesn't use", () => {
    const code = transpile(
      ts,
      "host.tsx",
      [
        `import { cs } from "@backtickjs/core";`,
        "export const one = ($module_1: number) => cs`1`;",
        "const $module_2 = 2;",
        "export const two = cs`[${cs`$module_2`}]`;",
      ].join("\n"),
      "@backtickjs/core",
    );
    assert.match(code, /\(\$module_1\) => cs\.create\(\$module_3, \[\]\)/);
    const declared = [...code.matchAll(/^const (\$module_\d+) = /gm)].map(
      ([, name]) => name,
    );
    assert.deepStrictEqual(declared.toSorted(), [
      "$module_2",
      "$module_3",
      "$module_4",
      "$module_5",
    ]);
  });
});
