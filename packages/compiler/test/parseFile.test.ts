import assert from "node:assert";
import { describe, it } from "node:test";
import { parseSourceText } from "@backtickjs/compiler";
import ts from "typescript";

describe("a file's prelude", () => {
  it("is found, its imports parsed", () => {
    const host = `
      const cs = prelude\`
        import { useState } from "react";
        import { Text, View } from "react-native";
      \`;
      const Box = cs\`View\`;
    `;
    const { prelude, scripts } = parseSourceText(ts, "host.tsx", host);
    const { file, start } = prelude!;
    assert.deepStrictEqual(
      file.statements.map((node) => node.getText()),
      [
        'import { useState } from "react";',
        'import { Text, View } from "react-native";',
      ],
    );
    assert.strictEqual(host.slice(start, start + file.text.length), file.text);
    assert.strictEqual(scripts.length, 1);
  });

  it("is none in a file without one", () => {
    const { prelude } = parseSourceText(ts, "host.tsx", "cs`1`;");
    assert.strictEqual(prelude, undefined);
  });
});
