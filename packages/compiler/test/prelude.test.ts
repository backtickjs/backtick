import assert from "node:assert";
import { describe, it } from "node:test";
import { transpile } from "@backtickjs/compiler";
import ts from "typescript";

// A host file as compiled: its code after the scripts' modules, and each
// constant it declares for a script or the prelude.
function compile(...lines: string[]) {
  const code = transpile(
    ts,
    "host.tsx",
    ['import { prelude } from "@backtickjs/core";', ...lines].join("\n"),
    "@backtickjs/core",
  );
  return {
    code,
    prelude:
      /^const (\$prelude\w*) = prelude\.cs\.create\(\$module_\d+, \[\]\);$/m.exec(
        code,
      )?.[1],
  };
}

const REACT = 'const cs = prelude`import { useState } from "react";`;';

describe("a file's prelude, compiled", () => {
  it("is a script, and the file's `cs` is core's", () => {
    const { code, prelude } = compile(REACT, "export const a = cs`1`;");
    assert.ok(prelude);
    assert.match(code, /^const cs = prelude\.cs;$/m);
    assert.match(code, /dependencies: \["react"\]/);
  });

  it("is passed to the scripts that read its names, nested ones too", () => {
    const { code, prelude } = compile(
      REACT,
      "const start = 1;",
      "export const reads = cs`() => useState($start)`;",
      "export const own = cs`(useState: any) => useState(1)`;",
      "export const nested = cs`[${cs`useState`}]`;",
    );
    const args = (name: string) =>
      new RegExp(`^export const ${name} = (.*);$`, "m")
        .exec(code)![1]!
        .replaceAll(/\$module_\d+/g, "$module")
        .replaceAll(prelude!, "$prelude");
    assert.strictEqual(args("reads"), "cs.create($module, [$prelude, start])");
    assert.strictEqual(args("own"), "cs.create($module, [])");
    assert.strictEqual(
      args("nested"),
      "cs.create($module, [cs.create($module, [$prelude])])",
    );
  });

  it("isn't passed to a script that reads only its types", () => {
    const { code } = compile(
      'const cs = prelude`import { type FC } from "react";`;',
      "export const a = cs`(x: FC) => x`;",
    );
    assert.match(code, /^export const a = cs\.create\(\$module_\d+, \[\]\);$/m);
  });

  it("is compiled in a file with no scripts", () => {
    assert.match(compile(REACT).code, /^const cs = prelude\.cs;$/m);
  });

  it("has a name the host file doesn't use", () => {
    const { prelude } = compile(
      REACT,
      "export const a = ($prelude_1: number) => cs`useState`;",
    );
    assert.strictEqual(prelude, "$prelude_2");
  });
});
