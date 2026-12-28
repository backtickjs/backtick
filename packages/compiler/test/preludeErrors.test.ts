import assert from "node:assert";
import { describe, it } from "node:test";
import { transpile } from "@backtickjs/compiler";
import ts from "typescript";

// What compiling a host file with this prelude reports: where, and what.
function errors(imports: string): [string, string][] {
  const host = [
    'import { prelude } from "@backtickjs/core";',
    `const cs = prelude\`${imports}\`;`,
    "export const a = cs`1`;",
  ].join("\n");
  const reported: [string, string][] = [];
  transpile(ts, "host.tsx", host, "@backtickjs/core", (diagnostic) => {
    const { start, length, messageText } = diagnostic;
    reported.push([
      host.slice(start, start! + length!),
      ts.flattenDiagnosticMessageText(messageText, "\n"),
    ]);
  });
  return reported;
}

describe("a prelude", () => {
  it("is fine with imports of packages", () => {
    for (const imports of [
      "",
      'import { a, type B } from "x"; import type { C } from "x";',
      'import a, * as b from "@x/y"; // a comment',
    ]) {
      assert.deepStrictEqual(errors(imports), [], imports);
    }
  });

  it("is refused where it doesn't parse, as TypeScript reads it", () => {
    assert.deepStrictEqual(errors('import { useState: x } from "react";'), [
      [":", "',' expected."],
    ]);
  });

  it("is refused a splice", () => {
    const imports = 'import { a } from "${name}";';
    assert.deepStrictEqual(errors(imports), [
      [imports, "A prelude can't hold a `${…}`: its imports are written out."],
    ]);
  });

  it("is refused what isn't an import", () => {
    assert.deepStrictEqual(errors('import { a } from "x"; const b = 1;'), [
      [
        "const b = 1;",
        "A prelude holds only imports. Write anything else as a script: cs`…`.",
      ],
    ]);
  });

  it("is refused an import that names nothing, or has attributes", () => {
    assert.deepStrictEqual(
      errors('import "x"; import a from "y" with { type: "json" };'),
      [
        [
          'import "x";',
          "An import in a prelude names what it takes. To only run the " +
            'package, require it in a script: cs`require("x")`.',
        ],
        [
          'with { type: "json" }',
          "An import in a prelude can't have attributes.",
        ],
      ],
    );
  });

  it("is refused one of the server's files", () => {
    assert.deepStrictEqual(errors('import { a } from "./a.js";'), [
      [
        '"./a.js"',
        "A prelude imports packages: the client has none of the server's " +
          "files. Import it outside the prelude, and splice it with `$`.",
      ],
    ]);
  });

  it("is refused a name a script can't read", () => {
    assert.deepStrictEqual(errors('import { $a, b as require } from "x";'), [
      [
        "$a",
        "Import this under another name, with `as`: a name with a `$` is a " +
          "splice in a script.",
      ],
      [
        "require",
        "Import this under another name, with `as`: `require` is what gives " +
          "a script the app's packages.",
      ],
    ]);
  });
});
