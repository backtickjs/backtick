import assert from "node:assert/strict";
import path from "node:path";
import { describe, it } from "node:test";
import { build } from "@backtickjs/bundler";
import { transpile } from "@backtickjs/compiler";
import * as core from "@backtickjs/core";
import ts from "typescript";

// What an app open through a deploy shows and keeps. It runs the bundles of the
// old server, then the new one's: what changed has to be made again, what
// didn't has to be the same value, as a store in it holds what the user did,
// and one store must never be handed what another held.

type Files = Readonly<Record<string, string>>;
type Exports = Record<string, core.Spliceable>;

// A server running `files`: each compiled by itself, as it loads.
function serve(
  files: Files,
  options?: Parameters<typeof transpile>[5],
): (file: string) => Exports {
  const loaded = new Map<string, Exports>();
  const load = (file: string): Exports => {
    let exports = loaded.get(file);
    if (exports === undefined) {
      exports = {};
      loaded.set(file, exports);
      const compiled = transpile(
        ts,
        file,
        files[file]!,
        "@backtickjs/core",
        (diagnostic) => assert.fail(String(diagnostic.messageText)),
        options,
      );
      const { outputText } = ts.transpileModule(compiled, {
        compilerOptions: {
          module: ts.ModuleKind.CommonJS,
          target: ts.ScriptTarget.ESNext,
        },
      });
      new Function("exports", "require", outputText)(
        exports,
        (specifier: string) =>
          specifier === "@backtickjs/core"
            ? core
            : load(path.posix.join(path.posix.dirname(file), specifier)),
      );
    }
    return exports;
  };
  return load;
}

const modules = { one: { name: "one" }, two: { name: "two" } };
const versions = { one: "1.0.0", two: "1.0.0" };

// An app that stays open: what it makes of each server's bundles.
function openApp() {
  const runtime = core.createRuntime({
    moduleMap: modules,
    installedPackages: versions,
  });
  return async (value: core.Spliceable): Promise<any> => {
    const { code } = await build({
      input: value as core.Client<unknown>,
      modules: versions,
    });
    return runtime.exec(code);
  };
}

const CORE =
  'import { createJsxElement, cs, prelude } from "@backtickjs/core";\n';

// `home.ts`'s `Home`, before a deploy and after it, in one open app.
async function homeAcross(before: Files, after: Files) {
  const run = openApp();
  return [
    await run(serve(before)("home.ts").Home),
    await run(serve(after)("home.ts").Home),
  ];
}

describe("a deploy shows", () => {
  const home = `${CORE}import { Label } from "./label.ts";\nexport const Home = cs\`({ label: $Label })\`;`;
  const label = (text: string) =>
    `${CORE}export const Label = cs\`"${text}"\`;`;

  it("a script changed in another file", async () => {
    const [before, after] = await homeAcross(
      { "home.ts": home, "label.ts": label("Count") },
      { "home.ts": home, "label.ts": label("Total") },
    );
    assert.equal(before.label, "Count");
    assert.equal(after.label, "Total");
  });

  it("a script changed several files away", async () => {
    const files = (text: string) => ({
      "home.ts": home,
      "label.ts": `${CORE}import { Text } from "./text.ts";\nexport const Label = cs\`[$Text]\`;`,
      "text.ts": `${CORE}export const Text = cs\`"${text}"\`;`,
    });
    const [before, after] = await homeAcross(files("Count"), files("Total"));
    assert.deepEqual(before.label, ["Count"]);
    assert.deepEqual(after.label, ["Total"]);
  });

  it("a script changed in the same file", async () => {
    const files = (text: string) => ({
      "home.ts": `${label(text)}\nexport const Home = cs\`({ label: $Label })\`;`,
    });
    const [before, after] = await homeAcross(files("Count"), files("Total"));
    assert.equal(before.label, "Count");
    assert.equal(after.label, "Total");
  });

  it("the script itself changed", async () => {
    const files = (n: number) => ({
      "home.ts": `${CORE}export const Home = cs\`${n}\`;`,
    });
    assert.deepEqual(await homeAcross(files(1), files(2)), [1, 2]);
  });

  it("a changed server value", async () => {
    const files = (value: string) => ({
      "home.ts": home,
      "label.ts": `export const Label = ${value};`,
    });
    const values: [string, string][] = [
      ["1", "2"],
      ["1", '"1"'],
      ["null", "undefined"],
      ["0", "-0"],
      ["[1, 2]", "[12]"],
      ['{ a: { b: "c" } }', '{ a: { b: "d" } }'],
      ['["a", "b"]', "['a\", \"b']"],
    ];
    for (const [one, two] of values) {
      const [before, after] = await homeAcross(files(one), files(two));
      const evaluated = (code: string) => new Function(`return ${code};`)();
      assert.deepStrictEqual(before.label, evaluated(one));
      assert.deepStrictEqual(after.label, evaluated(two));
    }
  });

  it("what a server component draws now", async () => {
    const files = (text: string) => ({
      "home.ts": `${CORE}import { text } from "./text.ts";
        const Label = async () => cs\`[$text]\`;
        export const Home = cs\`({ label: \${createJsxElement(Label, {})} })\`;`,
      "text.ts": `export const text = "${text}";`,
    });
    const [before, after] = await homeAcross(files("Count"), files("Total"));
    assert.deepEqual(before.label, ["Count"]);
    assert.deepEqual(after.label, ["Total"]);
  });

  it("a changed prelude", async () => {
    const files = (name: string) => ({
      "home.ts": `import { prelude } from "@backtickjs/core";
        const cs = prelude\`import { name } from "${name}";\`;
        export const Home = cs\`({ name })\`;`,
    });
    const [before, after] = await homeAcross(files("one"), files("two"));
    assert.equal(before.name, "one");
    assert.equal(after.name, "two");
  });

  it("one value where there were two", async () => {
    const files = (second: string) => ({
      "home.ts": `${CORE}import { a, b } from "./boxes.ts";\nexport const Home = cs\`[$a, $b]\`;`,
      "boxes.ts": `${CORE}const box = () => cs\`({})\`;\nexport const a = box();\nexport const b = ${second};`,
    });
    const [before, after] = await homeAcross(files("box()"), files("a"));
    assert.notEqual(before[0], before[1]);
    assert.equal(after[0], after[1]);
  });

  it("which variable a nested script reads", async () => {
    const files = (first: string, second: string) => ({
      "home.ts": `${CORE}export const Home = cs\`((x, y) => [\${cs\`${first}\`}, \${cs\`${second}\`}])(1, 2)\`;`,
    });
    const [before, after] = await homeAcross(files("x", "y"), files("y", "x"));
    assert.deepEqual(before, [1, 2]);
    assert.deepEqual(after, [2, 1]);
  });

  it("the same source compiled differently", async () => {
    const files = { "home.ts": `${CORE}export const Home = cs\`({ n: 1 })\`;` };
    const run = openApp();
    const before = await run(serve(files)("home.ts").Home);
    const after = await run(
      serve(files, {
        plugins: [
          (code) => ({
            code: code.replace("n: 1", "n: 2"),
            map: '{"version":3,"sources":[],"mappings":""}',
          }),
        ],
      })("home.ts").Home,
    );
    assert.equal(before.n, 1);
    assert.equal(after.n, 2);
  });
});

describe("a deploy keeps", () => {
  const cart = "export const cart = cs`({ items: [] })`;";
  // `cart` before a deploy and after it.
  const cartAcross = async (before: Files, after: Files) => {
    const run = openApp();
    const one = await run(serve(before)("stores.ts").cart);
    assert.deepEqual(one, { items: [] });
    return [one, await run(serve(after)("stores.ts").cart)];
  };
  const kept = async (before: string, after: string) => {
    const [one, two] = await cartAcross(
      { "stores.ts": CORE + before },
      { "stores.ts": CORE + after },
    );
    assert.equal(two, one);
  };

  it("everything when nothing changed", () => kept(cart, cart));

  it("a store when another file changes", async () => {
    const files = (text: string) => ({
      "stores.ts": CORE + cart,
      "label.ts": `export const label = "${text}";`,
    });
    const [one, two] = await cartAcross(files("Count"), files("Total"));
    assert.equal(two, one);
  });

  it("a store a changed screen splices", async () => {
    const files = (title: string) => ({
      "stores.ts": CORE + cart,
      "home.ts": `${CORE}import { cart } from "./stores.ts";\nexport const Home = cs\`({ title: "${title}", cart: $cart })\`;`,
    });
    const [before, after] = await homeAcross(files("Shop"), files("Store"));
    assert.equal(after.title, "Store");
    assert.equal(after.cart, before.cart);
  });

  it("a store whose spliced value is made again, but equal", async () => {
    const withInitial =
      "const initial = { currency: 'CAD', taxes: [5, 9.975] };\n" +
      "export const cart = cs`({ items: [], ...$initial })`;";
    const run = openApp();
    const files = { "stores.ts": CORE + withInitial };
    const one = await run(serve(files)("stores.ts").cart);
    assert.equal(await run(serve(files)("stores.ts").cart), one);
  });

  it("each server's own value while both are up", async () => {
    const run = openApp();
    const old = serve({ "stores.ts": CORE + cart });
    const next = serve({ "stores.ts": CORE + cart.replace("[]", "[1]") });
    const before = await run(old("stores.ts").cart);
    const after = await run(next("stores.ts").cart);
    assert.notEqual(after, before);
    assert.equal(await run(old("stores.ts").cart), before);
    assert.equal(await run(next("stores.ts").cart), after);
  });
});

describe("two stores written alike", () => {
  const cart = "export const cart = cs`({ items: [] })`;";
  const wishlist = "export const wishlist = cs`({ items: [] })`;";
  // `cart` and `wishlist` before a deploy and after it.
  const storesAcross = async (before: string, after: string) => {
    const run = openApp();
    const stores = async (source: string) => {
      const exports = serve({ "stores.ts": CORE + source })("stores.ts");
      return {
        cart: await run(exports.cart),
        wishlist: await run(exports.wishlist),
      };
    };
    const one = await stores(before);
    const two = await stores(after);
    for (const { cart, wishlist } of [one, two]) {
      assert.notEqual(cart, wishlist);
    }
    // each keeps its own or starts again
    assert.notEqual(two.cart, one.wishlist);
    assert.notEqual(two.wishlist, one.cart);
  };

  it("never trade places when they're swapped", () =>
    storesAcross(`${cart}\n${wishlist}`, `${wishlist}\n${cart}`));

  it("never trade places when another is added before them", () =>
    storesAcross(
      `${cart}\n${wishlist}`,
      `export const saved = cs\`({ items: [] })\`;\n${cart}\n${wishlist}`,
    ));

  it("never trade places where they aren't a variable's", async () => {
    const calls = (...names: string[]) =>
      [
        "const stores: Record<string, unknown> = {};",
        "const register = (name: string, store: unknown) => { stores[name] = store; };",
        ...names.map((name) => `register("${name}", cs\`({ items: [] })\`);`),
        "export const { cart, wishlist } = stores;",
      ].join("\n");
    await storesAcross(calls("cart", "wishlist"), calls("wishlist", "cart"));
    const literal = (...names: string[]) =>
      `export const { cart, wishlist } = { ${names
        .map((name) => `${name}: cs\`({ items: [] })\``)
        .join(", ")} };`;
    await storesAcross(
      literal("cart", "wishlist"),
      literal("wishlist", "cart"),
    );
  });

  it("never trade places when what names them is elsewhere in the file", async () => {
    const stores = (first: string, second: string) => `
      const first = "${first}";
      const second = "${second}";
      export const { cart, wishlist } = {
        [first]: cs\`({ items: [] })\`,
        [second]: cs\`({ items: [] })\`,
      };`;
    await storesAcross(stores("cart", "wishlist"), stores("wishlist", "cart"));
  });

  it("are two when one `cs` makes both, in a loop", async () => {
    const exports = serve({
      "stores.ts": `${CORE}export const stores: unknown[] = [];
for (const _ of [1, 2]) {
  stores.push(cs\`({ items: [] })\`);
}`,
    })("stores.ts");
    const [one, two] = await openApp()(exports.stores);
    assert.notEqual(one, two);
  });

  it("are two when their statements are the same text", async () => {
    const exports = serve({
      "stores.ts": `${CORE}export const stores: unknown[] = [];
stores.push(cs\`({ items: [] })\`);
stores.push(cs\`({ items: [] })\`);`,
    })("stores.ts");
    const [one, two] = await openApp()(exports.stores);
    assert.notEqual(one, two);
  });

  it("are two when their files are the same text", async () => {
    for (const file of [
      `${CORE}export const store = cs\`({ items: [] })\`;`,
      `${CORE}export const { store } = { store: cs\`({ items: [] })\` };`,
    ]) {
      const load = serve({ "cart.ts": file, "wishlist.ts": file });
      const run = openApp();
      assert.notEqual(
        await run(load("cart.ts").store),
        await run(load("wishlist.ts").store),
      );
    }
  });
});

it("a bundle can hold two versions of a library", async () => {
  const version = (first: string) =>
    serve({
      "lib/add.ts": `${CORE}${first}export const add = cs\`(x) => \${cs\`x + 1\`}\`;`,
    })("lib/add.ts").add!;
  const [one, two] = await openApp()([version(""), version("// 2.0\n")]);
  assert.equal(one(1), 2);
  assert.equal(two(2), 3);
});
