import assert from "node:assert";
import { describe, it } from "node:test";
import { virtualize } from "@backtickjs/compiler";
import ts from "typescript";

const script =
  "(p: { x: 1 }) => <$C a={$a.b} {...p}><$C.D>{${cs`<View>{p.x}</View>`}}" +
  "</$C.D><View>${a}</View></$C>";

// An editor reads a script at every keystroke, whether or not it parses.
describe("a script half typed", () => {
  it("is virtualized, wherever it's cut", () => {
    for (let end = 0; end <= script.length; end++) {
      const host =
        'import { prelude } from "@backtickjs/core";\n' +
        'const cs = prelude`import { View } from "react-native";`;\n' +
        `export const f = (a: any, C: any) => cs\`${script.slice(0, end)}\`;`;
      assert.doesNotThrow(() => virtualize(ts, "host.tsx", host), host);
    }
  });
});
