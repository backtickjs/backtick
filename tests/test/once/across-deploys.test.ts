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
