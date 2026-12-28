import assert from "node:assert";
import { describe, it } from "node:test";
import { transpile, virtualize } from "@backtickjs/compiler";
import ts from "typescript";

// What compiling a file holding the script `body` reports.
function refusals(body: string): string[] {
  const messages: string[] = [];
  transpile(
    ts,
    "test.tsx",
    `import { cs } from "@backtickjs/core";\nexport default cs\`${body}\`;`,
    "@backtickjs/core",
    (diagnostic) => messages.push(String(diagnostic.messageText)),
  );
  return messages;
}

describe("refusals", () => {
  it("a template literal inside a script is refused", () => {
    assert.deepStrictEqual(refusals("(n: number) => \\`\\${n}%\\`"), [
      "A `cs` client script can't hold a template literal, which `\\`` " +
        'would start. Build the string with `+`, e.g. n + "%".',
    ]);
    // In a string or a comment, `\\`` is a backtick, as it is anywhere else
    // in the host's template; a `\\\\` is the script's own.
    for (const body of [
      '"a\\\\b"',
      '"use \\`cs\\`"',
      "(() => { // a \\`cs\\` script\n return 1; })()",
      "(() => { /* \\` */ return 1; })()",
    ]) {
      assert.deepStrictEqual(refusals(body), [], body);
    }
  });

  it("a regex escaped as if in a string is warned about", () => {
    // Each `\\` in these strings is one backslash in the script.
    assert.deepStrictEqual(
      refusals("(s: string) => /\\\\B(?=\\\\d{3})/.test(s)"),
      [
        "`\\\\B` in this regex matches a backslash and `B`. A `cs` client " +
          "script is code as written, not a string, so write `\\B`.",
      ],
    );
    for (const body of [
      "(s: string) => /\\d+/.test(s)",
      "(s: string) => /\\\\/.test(s)",
      '(s: string) => s === "\\\\d"',
    ]) {
      assert.deepStrictEqual(refusals(body), [], body);
    }
  });

  it("a script warned about is still compiled", () => {
    const output = transpile(
      ts,
      "test.tsx",
      'import { cs } from "@backtickjs/core";\n' +
        "export default cs`(s: string) => /\\\\B(?=\\\\d{3})/.test(s)`;",
      "@backtickjs/core",
    );
    assert.doesNotMatch(output, /cs\s*`/);
  });

  it("a declared `$` name is refused, not emitted", () => {
    for (const body of [
      "(() => { function $done() {} })()",
      "(() => { class $Done {} })()",
      "(() => { const $done = 1; })()",
      "(() => { (($done) => 1)(); })()",
    ]) {
      assert.deepStrictEqual(
        refusals(body),
        [
          "`$`-prefixed names are reserved for unbraced splices in a `cs` " +
            "client script.",
        ],
        body,
      );
    }
  });

  it("a script that isn't one expression or one class is refused", () => {
    for (const body of [
      "a(); b()",
      "a()\nb()",
      "const x = 1",
      "if (a) b()",
      "{ a(); b(); }",
      "export class A {}",
      "abstract class A {}",
      "",
    ]) {
      assert.deepStrictEqual(
        refusals(body),
        [
          "A client script must be one expression or one class. Wrap statements " +
            "in a function: cs`() => { … }` runs each time it's called (a " +
            "component or an action); cs`(() => { … })()` runs once, when the " +
            "bundle loads (a value).",
        ],
        body,
      );
    }
    for (const body of [
      "a()",
      "a();",
      "(() => { a(); b(); })()",
      "class A {}",
    ]) {
      assert.deepStrictEqual(refusals(body), [], body);
    }
  });

  it("a script that doesn't parse is refused as TypeScript reads it", () => {
    assert.deepStrictEqual(refusals("a("), ["')' expected."]);
  });

  it("an import in a script is refused, naming the prelude", () => {
    const line = 'import { useState } from "react";';
    for (const body of [
      line,
      `${line} () => useState(0)`,
      `() => { ${line} return useState(0); }`,
    ]) {
      assert.deepStrictEqual(
        refusals(body),
        [
          "A `cs` client script can't hold an import. Write it in the file's " +
            `prelude: const cs = prelude\`${line}\`;`,
        ],
        body,
      );
    }
  });

  it("a tag naming what the script doesn't declare is refused", () => {
    assert.deepStrictEqual(refusals("<Card />"), [
      "`<Card>` names nothing this script declares. Import it in the file's " +
        "prelude if it's a package's. A host value used as a tag is spliced: " +
        "`<$Card>`.",
    ]);
    assert.deepStrictEqual(
      refusals("(() => { const Card = () => 1; return <Card />; })()"),
      [],
    );
    assert.deepStrictEqual(refusals("<div />"), []);
  });

  it("a member tag naming what the script doesn't declare is refused", () => {
    assert.deepStrictEqual(refusals("<ui.Card />"), [
      "`<ui.Card>` names nothing this script declares. Import it in the " +
        "file's prelude if it's a package's. A host value used as a tag is " +
        "spliced: `<$ui.Card>`.",
    ]);
    assert.deepStrictEqual(
      refusals(
        "(() => { const ui = { Card: () => 1 }; return <ui.Card />; })()",
      ),
      [],
    );
  });

  it("a tag spliced with `${…}` is refused", () => {
    assert.deepStrictEqual(refusals("<${Card} />"), [
      "A tag splices a host value by its name, e.g. `<$Card>`, not with `${…}`.",
    ]);
  });

  it("a name strict mode forbids is refused", () => {
    assert.deepStrictEqual(refusals("(() => { const await = 1; })()"), [
      "`await` is not allowed as a variable declaration name: it is " +
        "reserved in module code.",
    ]);
  });

  it("`import()` is refused", () => {
    for (const body of [
      'async () => (await import("react")).default',
      "(url: string) => import(url)",
    ]) {
      assert.deepStrictEqual(
        refusals(body),
        [
          "A `cs` client script can't use `import()`: React Native can't run " +
            "it. For one of the app's packages, use `require`, e.g. " +
            'require("react-native").',
        ],
        body,
      );
    }
    assert.deepStrictEqual(
      refusals('(react: typeof import("react")) => react.version'),
      [],
    );
  });

  it("`require` of anything but a package's name is refused", () => {
    for (const body of [
      "(name: string) => require(name)",
      'require("./file.js")',
      'require<{ a: 1 }>("react")',
      'require?.("react")',
      'require.resolve("react")',
      "(() => { const load = require; })()",
      "({ require })",
    ]) {
      assert.deepStrictEqual(
        refusals(body),
        [
          "`require` takes a package's name, written out, e.g. " +
            'require("react-native").',
        ],
        body,
      );
    }
    for (const body of [
      'require("@acme/ui/button")',
      "(o: any) => { const { require: r } = o; return o.require(r); }",
    ]) {
      assert.deepStrictEqual(refusals(body), [], body);
    }
  });

  it("declaring `require` is refused", () => {
    for (const body of [
      "(require: number) => 1",
      "() => { const require = 1; }",
      "(o: any) => { const { a: require } = o; }",
      "() => { function require() {} }",
      "(function require() {})",
    ]) {
      assert.deepStrictEqual(
        refusals(body),
        [
          "A `cs` client script can't declare `require`: it's what gives it " +
            "the app's packages. Use another name.",
        ],
        body,
      );
    }
  });
});

describe("a prelude", () => {
  const imports = 'prelude`import { View } from "react-native";`';
  // What's refused in a file, each with where it stands.
  const refused = (host: string) =>
    virtualize(ts, "test.tsx", host).diagnostics.map(({ message, range }) => [
      message,
      host.slice(range.start, range.end),
    ]);

  it("is refused after a file's first", () => {
    assert.deepStrictEqual(
      refused(
        'const cs = prelude`import { useState } from "react";`;\n' +
          `const box = () => { const cs = ${imports}; return cs\`1\`; };\n`,
      ),
      [
        [
          "A file has one `prelude`, which all its scripts read. Move these " +
            "imports to the first.",
          imports,
        ],
      ],
    );
  });

  it("is refused where it isn't the file's own `cs`", () => {
    assert.deepStrictEqual(refused(`const cs = ${imports};`), []);
    for (const host of [
      `const ui = ${imports};`,
      `let cs = ${imports};`,
      `export const cs = ${imports};`,
      `const { cs } = ${imports};`,
      `const cs = [${imports}];`,
      `const box = () => { const cs = ${imports}; };`,
      `${imports};`,
    ]) {
      assert.deepStrictEqual(
        refused(host),
        [
          [
            "A `prelude` makes the file's own `cs`. Write it at the top of the " +
              "file, not exported: const cs = prelude`…`;",
            imports,
          ],
        ],
        host,
      );
    }
  });
});

describe('an import `with { backtick: "client" }`', () => {
  it("is refused, naming the prelude that replaces it", () => {
    const { diagnostics } = virtualize(
      ts,
      "test.tsx",
      'import { View } from "react-native" with { backtick: "client" };\n' +
        'import data from "./data.json" with { type: "json" };\n',
    );
    assert.deepStrictEqual(
      diagnostics.map(({ message }) => message),
      [
        '`with { backtick: "client" }` was removed. Import the package in ' +
          "the file's prelude: const cs = prelude`import { View } from " +
          '"react-native";`;',
      ],
    );
  });
});
