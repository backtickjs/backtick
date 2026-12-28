import assert from "node:assert";
import { describe, it } from "node:test";
import { parseSourceText } from "@backtickjs/compiler";
import ts from "typescript";
import { emitScript } from "../dist/emitScript.js";

describe("the names a script reads from its prelude", () => {
  it("are declared above it, and it's left as written", () => {
    const { scripts } = parseSourceText(
      ts,
      "host.tsx",
      "cs`() => { const [n] = useState(1); return <View>{n}</View>; }`;",
    );
    const { code } = emitScript(
      ts,
      scripts[0]!,
      [
        {
          kind: "prelude",
          expression: ts.factory.createIdentifier("prelude"),
          names: ["useState", "View"],
        },
      ],
      new Map(),
    );
    assert.strictEqual(
      code,
      `export default (($prelude0) => {
    const { useState, View } = $prelude0();
    return () => { const [n] = useState(1); return <View>{n}</View>; };
});`,
    );
  });
});
