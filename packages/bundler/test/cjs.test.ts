import assert from "node:assert/strict";
import { test } from "node:test";
import { prelude } from "@backtickjs/core";
import { build } from "../dist/index.js";

const cs = prelude`
  import { greet } from "app";
`;

const greet = cs`greet`;

test("the value is `module.exports`, its packages `require` calls", async () => {
  const { code } = await build({
    input: greet,
    modules: { app: "1.0.0" },
  });
  assert.match(code, /require\("app"\)\.greet/);
  assert.match(code, /\nmodule\.exports = \(\$value\d+\);$/);
  assert.doesNotMatch(code, /^(import|export) /m);
});

// What a client that isn't a browser does with one: hand it `require`, its
// own packages by name, and read what it exports.
test("a CommonJS bundle runs with the `require` its client hands it", async () => {
  const { code } = await build({
    input: cs`${{ greet, name: "world" }}`,
    modules: { app: "1.0.0" },
  });
  const module = { exports: {} as unknown };
  const require = (specifier: string) => {
    assert.equal(specifier, "app");
    return { greet: (name: string) => `Hello ${name}!` };
  };
  new Function("module", "exports", "require", code)(
    module,
    module.exports,
    require,
  );
  const { greet: run, name } = module.exports as {
    greet: (name: string) => string;
    name: string;
  };
  assert.equal(run(name), "Hello world!");
});
