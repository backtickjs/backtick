import assert from "node:assert/strict";
import { test } from "node:test";
import { type Bundle, createRuntime, type Runtime } from "../dist/index.js";

// Bundles written out as the bundler writes them: CommonJS, `$cached`
// reading `module.cache` as its runtime hands it.
const bundle = <T>(code: string) => `"use strict";\n${code}` as Bundle<T>;
const counter = bundle<number>(`
const $cache = module.cache ?? new Map();
if (!$cache.has("count")) {
  $cache.set("count", { count: 0 });
}
module.exports = ++$cache.get("count").count;
`);
async function load(
  input: Parameters<Runtime["fetch"]>[0],
  init: RequestInit | undefined,
  runtime: Runtime,
) {
  const response = await runtime.fetch(input, init);
  return runtime.exec(await response.text());
}
const empty = { moduleMap: {}, installedPackages: {}, load };

test("exec runs a bundle with the runtime's modules", async () => {
  const runtime = createRuntime({
    moduleMap: { app: { answer: 41 } },
    installedPackages: { app: "1.0.0" },
    load,
  });
  const value = await runtime.exec(
    bundle<number>('module.exports = require("app").answer + 1;'),
  );
  assert.equal(value, 42);
});

test("an export the bundle names that the module lacks fails as the bundle starts", async () => {
  const runtime = createRuntime({
    moduleMap: { app: { answer: 41 } },
    installedPackages: { app: "1.0.0" },
    load,
  });
  await assert.rejects(
    runtime.exec(
      bundle(
        'const { greet: $i0 } = require("app", "greet");\nmodule.exports = $i0;',
      ),
    ),
    (error) =>
      error instanceof Error &&
      error.name === "ClientImportError" &&
      error.message ===
        [
          'The bundle imports `greet` from "app", which app@1.0.0 doesn\'t have.',
          'Install a version of app that has it for future builds. For builds already out, check `supports("app", range)` on the server and render a fallback.',
        ].join("\n"),
  );
});

test("checking an export reads no getter", async () => {
  let reads = 0;
  const app = {
    get answer() {
      reads++;
      return 41;
    },
  };
  const runtime = createRuntime({
    moduleMap: { app },
    installedPackages: { app: "1.0.0" },
    load,
  });
  const value = await runtime.exec(
    bundle<number>(
      'const { answer: $i0 } = require("app", "answer");\nmodule.exports = $i0 + 1;',
    ),
  );
  assert.equal(value, 42);
  assert.equal(reads, 1);
});

test("a module the runtime doesn't provide fails with its name", async () => {
  await assert.rejects(
    createRuntime(empty).exec(bundle('module.exports = require("app");')),
    (error) =>
      error instanceof Error &&
      /^The bundle requires "app", which isn't in the moduleMap the app passes to createRuntime\./.test(
        error.message,
      ),
  );
});

test("the bundles a runtime runs share its cache", async () => {
  const runtime = createRuntime(empty);
  assert.equal(await runtime.exec(counter), 1);
  assert.equal(await runtime.exec(counter), 2);
});

test("two runtimes keep their own cache", async () => {
  assert.equal(await createRuntime(empty).exec(counter), 1);
  assert.equal(await createRuntime(empty).exec(counter), 1);
});

test("a created runtime keeps its own values, apart from its runtime's", async () => {
  const runtime = createRuntime(empty);
  assert.equal(await runtime.exec(counter), 1);
  const created = runtime.create();
  assert.equal(await created.exec(counter), 1);
  assert.equal(await runtime.exec(counter), 2);
});

test("a module from a package without a version throws as the app starts", () => {
  assert.throws(
    () =>
      createRuntime({ moduleMap: { app: {} }, installedPackages: {}, load }),
    /The moduleMap offers "app", but installedPackages has no version of app\.\nAdd app to package\.json's dependencies and reinstall/,
  );
});

// A runtime whose requests `answer` answers, keeping them.
function serve(answer: (request: Request) => Response | Promise<Response>) {
  const requests: Request[] = [];
  const runtime = createRuntime({
    moduleMap: { app: { answer: 41 }, "app/extra": {} },
    installedPackages: { app: "1.0.0" },
    load,
    fetch: (request) => {
      requests.push(request);
      return answer(request);
    },
  });
  return { requests, runtime };
}

test("fetch sends the modules the runtime provides, always its own", async () => {
  const { requests, runtime } = serve(() => new Response("ok"));
  await runtime.fetch("https://api.test/answer", {
    method: "POST",
    headers: { "x-backtick-modules": "{}", "x-other": "kept" },
  });
  const [request] = requests;
  assert.equal(request!.url, "https://api.test/answer");
  assert.equal(request!.method, "POST");
  assert.equal(request!.headers.get("x-other"), "kept");
  assert.deepEqual(JSON.parse(request!.headers.get("x-backtick-modules")!), {
    app: "1.0.0",
    "app/extra": "1.0.0",
  });
});

test("fetch answers as fetch does, whatever the status, its body unread", async () => {
  const refused = new Response("update the app", { status: 406 });
  const { runtime } = serve(() => refused);
  const response = await runtime.fetch("https://api.test/");
  assert.equal(response, refused);
  assert.equal(response.bodyUsed, false);
});

test("fetch's own errors pass through", async () => {
  const down = new TypeError("Network request failed");
  const { runtime } = serve(() => {
    throw down;
  });
  await assert.rejects(
    runtime.fetch("https://api.test/"),
    (error) => error === down,
  );
});

test("what fetch answers runs with exec", async () => {
  const { runtime } = serve(
    () => new Response(bundle('module.exports = require("app").answer + 1;')),
  );
  const response = await runtime.fetch<number>("https://api.test/");
  assert.equal(await runtime.exec(await response.text()), 42);
});

test("load, fetching then running, sends the runtime's modules", async () => {
  const { requests, runtime } = serve(
    () => new Response(bundle('module.exports = require("app").answer + 1;')),
  );
  assert.equal(await runtime.load<number>("https://api.test/answer"), 42);
  assert.deepEqual(
    JSON.parse(requests[0]!.headers.get("x-backtick-modules")!),
    {
      app: "1.0.0",
      "app/extra": "1.0.0",
    },
  );
});

test("load goes through the app's load, handed fetch's arguments and the runtime", async () => {
  const calls: unknown[][] = [];
  const runtime = createRuntime({
    ...empty,
    load: async (input, init, loading) => {
      calls.push([input, init, loading]);
      return "loaded " + String(input);
    },
  });
  const init = { method: "POST" };
  assert.equal(await runtime.load<string>("/home", init), "loaded /home");
  assert.deepEqual(calls, [["/home", init, runtime]]);
});

test("a created runtime hands the app's load itself", async () => {
  const handed: unknown[] = [];
  const runtime = createRuntime({
    ...empty,
    load: async (_input, _init, loading) => handed.push(loading),
  });
  const created = runtime.create();
  await created.load("/");
  assert.deepEqual(handed, [created]);
});

test("the app's load decides what a refusal does", async () => {
  const runtime = createRuntime({
    moduleMap: {},
    installedPackages: {},
    fetch: () => new Response("update the app", { status: 406 }),
    load: async (input, init, loading) => {
      const response = await loading.fetch(input, init);
      return response.status === 406
        ? "please update"
        : loading.exec(await response.text());
    },
  });
  assert.equal(await runtime.load("https://api.test/"), "please update");
});

test("a created runtime has its runtime's modules and fetch", async () => {
  const { requests, runtime } = serve(() => new Response("ok"));
  const created = runtime.create();
  assert.deepEqual(created.modules, runtime.modules);
  await created.fetch("https://api.test/answer");
  assert.equal(requests.length, 1);
  assert.deepEqual(
    JSON.parse(requests[0]!.headers.get("x-backtick-modules")!),
    {
      app: "1.0.0",
      "app/extra": "1.0.0",
    },
  );
  assert.equal(
    await created.exec(
      bundle<number>('module.exports = require("app").answer + 1;'),
    ),
    42,
  );
});

test("exec refuses text that isn't a bundle", async () => {
  const runtime = createRuntime({ moduleMap: {}, installedPackages: {}, load });
  // What reaches an app besides a bundle: error pages, JSON, empty bodies,
  // which would otherwise throw far from their cause, or run to `{}`.
  for (const text of [
    "<!doctype html><title>502</title>",
    '{"error":"invalid_token"}',
    "Internal Server Error",
    "",
    "[]",
    "null",
    "module.exports = 1;",
    ' "use strict";\nmodule.exports = 1;',
  ]) {
    await assert.rejects(
      () => runtime.exec(text as Bundle<unknown>),
      (error) =>
        error instanceof TypeError &&
        error.message.startsWith(
          'Not a bundle: it doesn\'t start with "use strict";',
        ) &&
        error.message.includes(JSON.stringify(text.slice(0, 80))),
    );
  }
});
