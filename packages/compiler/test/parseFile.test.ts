import assert from "node:assert";
import { describe, it } from "node:test";
import { parseSourceText } from "@backtickjs/compiler";
import ts from "typescript";

describe("a file's preludes", () => {
  it("are each found, wherever they stand, their imports parsed", () => {
    const host = `
      const one = () => {
        const cs = prelude\`import { useState } from "react";\`;
        return cs\`useState\`;
      };
      const two = () => {
        const cs = prelude\`
          import { Text, View } from "react-native";
        \`;
        return cs\`View\`;
      };
    `;
    const { preludes, scripts } = parseSourceText(ts, "host.tsx", host);
    assert.deepStrictEqual(
      preludes.map(({ file }) => file.statements.map((node) => node.getText())),
      [
        ['import { useState } from "react";'],
        ['import { Text, View } from "react-native";'],
      ],
    );
    assert.strictEqual(scripts.length, 2);
    for (const { file, start, text } of preludes) {
      const at = start + file.statements[0]!.getStart(file);
      assert.ok(host.startsWith("import {", at));
      assert.strictEqual(host.slice(start, start + text.length), text);
    }
  });

  it("are none in a file without one", () => {
    const { preludes } = parseSourceText(ts, "host.tsx", "cs`1`;");
    assert.deepStrictEqual(preludes, []);
  });
});
