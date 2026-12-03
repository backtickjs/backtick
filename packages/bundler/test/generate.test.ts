import assert from "node:assert/strict";
import { test } from "node:test";
import { createImport, createJsxElement, cs } from "@backtickjs/core";
import {
  BundlerError,
  bundler,
  ClientImportError,
  supports,
} from "../dist/index.js";

test("the output is a module whose default export is the value", async () => {
  const bundle = await bundler.build({ input: cs`${42}`, modules: {} });
  // After the module table, empty, and its `require`.
  assert.match(bundle.generate().code, /\nconst \$thunk0 = \(\) => \(42\);\n/);
});

test("every bundle starts with its pragma, then strict", async () => {
  // What the client's `exec` checks for.
  const greet = createImport({ name: "greet", from: "app", version: "1.0.0" });
  for (const input of [cs`${42}`, greet, cs`$greet("world")`]) {
    const bundle = await bundler.build({ input, modules: { app: "1.0.0" } });
    for (const sourcemap of [false, "inline", "hidden"] as const) {
      assert.ok(
        bundle
          .generate({ sourcemap })
          .code.startsWith('// @backtickjs\n"use strict";\n'),
      );
    }
  }
});

test("the modules are { specifier: version }, as a client sends them", async () => {
  for (const modules of [
    null,
    [],
    { react: 19 },
    { react: "latest" },
    { react: "^19.0.0" },
  ]) {
    await assert.rejects(
      () => bundler.build({ input: cs`${42}`, modules: modules as never }),
      /The modules aren't \{ specifier: version \}/,
    );
  }
});

test("a map is written only where one is asked for", async () => {
  const bundle = await bundler.build({ input: cs`${42}`, modules: {} });
  const { code } = bundle.generate();
  assert.deepEqual(bundle.generate(), { code, map: null });
  assert.deepEqual(bundle.generate({ sourcemap: false }), {
    code,
    map: null,
  });
  const { map } = bundle.generate({ sourcemap: "hidden" });
  assert.equal(JSON.parse(map!).version, 3);
  assert.deepEqual(bundle.generate({ sourcemap: "hidden" }), {
    code,
    map,
  });
  assert.deepEqual(bundle.generate({ sourcemap: "inline" }), {
    code: `${code}\n//# sourceMappingURL=data:application/json;charset=utf-8,${encodeURIComponent(map!)}`,
    map,
  });
});

test("a script's import from a module the client doesn't provide is refused", async () => {
  const greet = createImport({ name: "greet", from: "app", version: "1.0.0" });
  await assert.rejects(
    () =>
      bundler.build({
        input: greet,
        modules: { "solid-js": "1.9.14" },
      }),
    (error) =>
      error instanceof ClientImportError &&
      error instanceof BundlerError &&
      error.name === "ClientImportError" &&
      error.message ===
        'The bundle imports `greet` from "app", which isn\'t in the app\'s moduleMap. Add it there, or check `supports("app", "*")` for builds already out.',
  );
});

test("a script's import is bundled whatever version of its module the client has", async () => {
  // The exports in it, only the client knows: its `require` checks them.
  const Portal = createImport({
    name: "Portal",
    from: "solid-js/web",
    version: "2.0.0",
  });
  const bundle = await bundler.build({
    input: Portal,
    modules: { "solid-js/web": "1.9.14" },
  });
  assert.match(bundle.generate().code, /require\("solid-js\/web"\)/);
});

test("refuseImport refuses an import with its reason, given the app's version", async () => {
  const Portal = createImport({
    name: "Portal",
    from: "solid-js/web",
    version: "2.0.0",
  });
  const asked: unknown[] = [];
  const build = (reason?: string) =>
    bundler.build({
      // twice, to see it's asked once per import
      input: cs`${[Portal, Portal]}`,
      modules: { "solid-js/web": "1.9.14" },
      refuseImport: (clientImport) => {
        asked.push(clientImport);
        return reason;
      },
    });
  await build();
  // the app's version, not the one the server typechecked against
  assert.deepEqual(asked, [
    { name: "Portal", from: "solid-js/web", version: "1.9.14" },
  ]);
  await assert.rejects(
    () => build("Portal changed in 1.9.15"),
    (error) =>
      error instanceof ClientImportError &&
      error.message ===
        'The bundle imports `Portal` from "solid-js/web@1.9.14", refused: Portal changed in 1.9.15',
  );
});

test("a module is provided by its own specifier, not its package", async () => {
  const Portal = createImport({
    name: "Portal",
    from: "solid-js/web",
    version: "1.9.0",
  });
  const button = createImport({
    name: "button",
    from: "@scope/ui/button",
    version: "1.0.0",
  });
  const bundle = await bundler.build({
    input: cs`${[Portal, button]}`,
    modules: { "solid-js/web": "1.9.14", "@scope/ui/button": "1.2.0" },
  });
  const { code } = bundle.generate();
  assert.match(code, /require\("solid-js\/web"/);
  assert.match(code, /require\("@scope\/ui\/button"/);
  // its package alone isn't the module
  await assert.rejects(
    () => bundler.build({ input: Portal, modules: { "solid-js": "1.9.14" } }),
    /The bundle imports `Portal` from "solid-js\/web", which isn't in the app's moduleMap/,
  );
});

test("what the bundler refuses throws a BundlerError", async () => {
  await assert.rejects(
    () => bundler.build({ input: Symbol("key") as never, modules: {} }),
    (error) =>
      error instanceof BundlerError &&
      error.name === "BundlerError" &&
      /^Can't splice a symbol/.test(error.message),
  );
});

test("what a server component throws passes through as it is", async () => {
  const failed = new Error("the database is down");
  const Failing = () => {
    throw failed;
  };
  await assert.rejects(
    () => bundler.build({ input: createJsxElement(Failing, {}), modules: {} }),
    (error) => error === failed,
  );
});

test("supports answers for the client a build is for, in a server component", async () => {
  const Haptics = async () => {
    // after an await, as a server component that reads data first would
    await Promise.resolve();
    return supports("expo-haptics", "^15") ? "haptics" : "none";
  };
  const drawn = async (modules: Record<string, string>) =>
    (
      await bundler.build({ input: createJsxElement(Haptics, {}), modules })
    ).generate().code;
  // at once, as a server answering three clients: each build its own
  const [newer, older, without] = await Promise.all([
    drawn({ "expo-haptics": "15.0.1" }),
    drawn({ "expo-haptics": "14.0.0" }),
    drawn({}),
  ]);
  assert.match(newer, /"haptics"/);
  assert.match(older, /"none"/);
  assert.match(without, /"none"/);
  // a prerelease, as the version it is
  assert.match(await drawn({ "expo-haptics": "15.1.0-rc.1" }), /"haptics"/);
  assert.match(await drawn({ "expo-haptics": "15.0.0-rc.1" }), /"haptics"/);
  assert.match(await drawn({ "expo-haptics": "14.1.0-rc.1" }), /"none"/);
});

test("supports is refused outside a build, with no client to ask about", () => {
  assert.throws(
    () => supports("expo-haptics", "^15"),
    (error) =>
      error instanceof BundlerError &&
      /was called outside a build\. Call it in a server component, while bundler\.build runs it/.test(
        error.message,
      ),
  );
});
