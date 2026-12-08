import assert from "node:assert";
import { describe, it } from "node:test";
import { compileFile, transpile } from "@backtickjs/compiler";
import { addMapping, GenMapping, toEncodedMap } from "@jridgewell/gen-mapping";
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

describe("a server hook", () => {
  const source = [
    `import { cs } from "@backtickjs/core";`,
    "const Counter = cs`<b>{1}</b>`;",
    `export const page = <main>{Counter}</main>;`,
  ].join("\n");

  // Writes `<main>` as a call, as React's JSX transform would.
  const server = (code: string) => ({
    code: code.replace("<main>{Counter}</main>", `h("main", Counter)`),
    map: JSON.stringify({
      version: 3,
      sources: ["x"],
      names: [],
      mappings: "",
    }),
  });

  it("is given the host's JSX as JSX, and a script's in a string", () => {
    const seen: string[] = [];
    const code = transpile(ts, {
      fileName: "host.tsx",
      sourceText: source,
      plugins: [
        {
          server: (code, id) => {
            seen.push(code);
            assert.equal(id, "host.tsx");
            return server(code);
          },
        },
      ],
    });
    assert.match(seen[0]!, /export const page = <main>\{Counter\}<\/main>;/);
    assert.match(seen[0]!, /code: ".*<b>\{1\}<\/b>.*",/);
    assert.match(code, /export const page = h\("main", Counter\);/);
  });

  it("keeps a loader's source map inline, its source included", () => {
    // A hook that changes nothing, with a map saying so, line for line.
    const identity = (code: string, id: string) => {
      const map = new GenMapping({ file: id });
      code.split("\n").forEach((_, line) => {
        addMapping(map, {
          generated: { line: line + 1, column: 0 },
          source: id,
          original: { line: line + 1, column: 0 },
        });
      });
      return { code, map: JSON.stringify(toEncodedMap(map)) };
    };
    const code = compileFile(ts, `${import.meta.dirname}/host.tsx`, source, {
      plugins: [{ server: identity }],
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
