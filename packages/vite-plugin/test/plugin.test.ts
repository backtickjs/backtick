import assert from "node:assert/strict";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { build, type Plugin } from "vite";
import backtick from "../src/index.ts";

const root = fileURLToPath(new URL("./fixture/", import.meta.url));

// What the framework's plugin, after this one, is given.
function framework(seen: Map<string, string>): Plugin {
  return {
    name: "framework",
    transform(code, id) {
      seen.set(id.slice(root.length), code);
      // Its JSX compiled away, as the framework's would.
      return code.replace("<main>{Counter}</main>", `["main", Counter]`);
    },
  };
}

async function compile(entry: string, seen = new Map<string, string>()) {
  await build({
    root,
    configFile: false,
    logLevel: "silent",
    plugins: [backtick(), framework(seen)],
    build: { ssr: entry, write: false },
  });
  return seen;
}

test("the framework's plugin is given the scripts compiled, the JSX as written", async () => {
  const code = (await compile("src/page.tsx")).get("src/page.tsx")!;
  assert.match(code, /export const page = <main>\{Counter\}<\/main>;/);
  assert.match(code, /const Counter = cs\.create\(\$module0, \[\]\);/);
});

test("a file with a script the compiler refuses fails the build", async () => {
  await assert.rejects(
    compile("src/refused.ts"),
    /refused\.ts\(4,9\): error TS0: `\$`-prefixed names are reserved/,
  );
});
