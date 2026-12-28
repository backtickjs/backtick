import assert from "node:assert";
import { describe, it } from "node:test";
import { parseSourceText } from "@backtickjs/compiler";
import ts from "typescript";
import { preludeScript } from "../dist/preludeScript.js";

// The script a prelude of these imports is short for.
function script(imports: string) {
  const host = `const cs = prelude\`${imports}\`;`;
  const { sourceFile, prelude } = parseSourceText(ts, "host.tsx", host);
  return { host, ...preludeScript(ts, sourceFile, prelude!) };
}

describe("a prelude's script", () => {
  it("is an object of what it imports, by name", () => {
    for (const [imports, code] of [
      ['import { a } from "x";', '({ a: require("x").a, })'],
      ['import { a as b } from "x";', '({ b: require("x").a, })'],
      [
        'import { "a-b" as c } from "@x/y";',
        '({ c: require("@x/y")["a-b"], })',
      ],
      ['import a from "x";', '({ a: require("x").default ?? require("x"), })'],
      [
        'import { default as a } from "x";',
        '({ a: require("x").default ?? require("x"), })',
      ],
      ['import * as a from "x";', '({ a: require("x"), })'],
      [
        'import a, { b } from "x"; import { c } from "y";',
        '({ a: require("x").default ?? require("x"), b: require("x").b, c: require("y").c, })',
      ],
      ["", "({ })"],
    ] as const) {
      assert.strictEqual(script(imports).textWithPlaceholders, code, imports);
    }
  });

  it("leaves out types", () => {
    const { textWithPlaceholders } = script(
      'import type { A } from "x"; import { type B, c } from "y";',
    );
    assert.strictEqual(textWithPlaceholders, '({ c: require("y").c, })');
  });

  it("maps each name's code to the name in the host file", () => {
    const { host, textWithPlaceholders, toSourceOffset } = script(
      'import { a, b } from "x";',
    );
    const at = toSourceOffset(textWithPlaceholders.indexOf('require("x").b'));
    assert.ok(host.startsWith('b } from "x"', at));
  });
});
