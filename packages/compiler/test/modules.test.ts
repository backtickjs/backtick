import assert from "node:assert";
import { describe, it } from "node:test";
import { compileFile, transpile } from "@backtickjs/compiler";
import ts from "typescript";

describe("a script's module", () => {
  it("is declared once after the imports, and shared by every run", () => {
    const code = transpile(ts, {
      fileName: "host.tsx",
      sourceText: [
        `import { cs } from "@backtickjs/core";`,
        `export function row(label: string) {`,
        "  return cs`<li>{$label}</li>`;",
        `}`,
      ].join("\n"),
    });
    const lines = code.split("\n");
    const declared = lines.findIndex((line) => line === "const $module0 = {");
    assert.ok(declared > lines.findIndex((line) => line.startsWith("import ")));
    assert.ok(
      declared <
        lines.findIndex((line) => line.startsWith("export function row")),
    );
    assert.match(code, /params: \[\{ kind: "splice", bindings: \[\] \}\]/);
    assert.match(code, /return cs\.create\(\$module0, \[label\]\);/);
  });
});

describe("a host file's JSX", () => {
  const source = [
    `import { cs } from "@backtickjs/core";`,
    "const Counter = cs`<b>{1}</b>`;",
    `export const page = <main>{Counter}</main>;`,
  ].join("\n");

  it("is left as JSX without a `jsx`, and a script's is in a string", () => {
    const code = transpile(ts, { fileName: "host.tsx", sourceText: source });
    assert.match(code, /export const page = <main>\{Counter\}<\/main>;/);
    assert.match(code, /code: ".*<b>\{1\}<\/b>.*",/);
  });

  it("keeps a loader's source map inline, its source included", () => {
    const code = compileFile(ts, `${import.meta.dirname}/host.tsx`, source, {
      transforms: [],
    });
    const map = JSON.parse(
      Buffer.from(
        code.match(
          /\n\/\/# sourceMappingURL=data:application\/json;base64,(.*)$/,
        )![1]!,
        "base64",
      ).toString(),
    ) as { sources: string[]; sourcesContent: string[] };
    assert.deepEqual(map.sources, ["host.tsx"]);
    assert.equal(map.sourcesContent[0], source);
  });
});
