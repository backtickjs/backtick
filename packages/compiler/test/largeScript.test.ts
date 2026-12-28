import assert from "node:assert";
import { describe, it } from "node:test";
import { virtualize } from "@backtickjs/compiler";
import ts from "typescript";

// More words than a call can take as arguments.
const numbers = "1,".repeat(150_000);
const script = `cs\`[${numbers}]\``;

const cases = {
  "a script": `const a = ${script};`,
  "a script in a splice": `const a = cs\`[\${${script}}]\`;`,
  "a script with an error": `const a = cs\`[${numbers}] const\`;`,
};

describe("a very large script", () => {
  for (const [name, code] of Object.entries(cases)) {
    it(`is typechecked: ${name}`, () => {
      const source = `import { cs } from "@backtickjs/core";\n${code}\n`;
      const { virtualCode } = virtualize(ts, "/a.tsx", source);
      assert.ok(virtualCode.includes(numbers));
    });
  }
});
