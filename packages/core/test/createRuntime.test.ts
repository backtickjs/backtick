import assert from "node:assert/strict";
import { test } from "node:test";
import { type Bundle, createRuntime } from "../dist/index.js";

// Bundles written out as the bundler writes them: CommonJS, `$singleton`
// reading `module.cache` as its runtime hands it.
const bundle = <T>(code: string) =>
  `// @backtickjs\n"use strict";\n${code}` as Bundle<T>;
const counter = bundle<number>(`
const $cache = module.cache ?? new Map();
if (!$cache.has("count")) {
  $cache.set("count", { count: 0 });
}
module.exports = ++$cache.get("count").count;
`);
const empty = { moduleMap: {}, installedPackages: {} };

test("exec runs a bundle with the runtime's modules", () => {
  const runtime = createRuntime({
    moduleMap: { app: { answer: 41 } },
    installedPackages: { app: "1.0.0" },
  });
  const value = runtime.exec(
    bundle<number>('module.exports = require("app").answer + 1;'),
  );
  assert.equal(value, 42);
});

test("exec answers a root that is a promise as that promise", async () => {
  const value = createRuntime(empty).exec(
    bundle<Promise<number>>("module.exports = Promise.resolve(42);"),
  );
  assert.ok(value instanceof Promise);
  assert.equal(await value, 42);
});

test("a module the runtime doesn't provide fails with its name", () => {
  assert.throws(
    () => createRuntime(empty).exec(bundle('module.exports = require("app");')),
    (error) =>
      error instanceof Error &&
      /^The bundle requires "app", which isn't in the moduleMap\. Add it to the moduleMap you pass to createRuntime\.$/.test(
        error.message,
      ),
  );
});

test("the bundles a runtime runs share its cache", () => {
  const runtime = createRuntime(empty);
  assert.equal(runtime.exec(counter), 1);
  assert.equal(runtime.exec(counter), 2);
});

test("two runtimes keep their own cache", () => {
  assert.equal(createRuntime(empty).exec(counter), 1);
  assert.equal(createRuntime(empty).exec(counter), 1);
});

test("a created runtime keeps its own values, apart from its runtime's", () => {
  const runtime = createRuntime(empty);
  assert.equal(runtime.exec(counter), 1);
  const created = runtime.create();
  assert.equal(created.exec(counter), 1);
  assert.equal(runtime.exec(counter), 2);
});

test("a module from a package without a version throws as the app starts", () => {
  assert.throws(
    () => createRuntime({ moduleMap: { app: {} }, installedPackages: {} }),
    /The moduleMap offers "app", but installedPackages has no version of app\. Add app to package\.json and reinstall\.$/,
  );
});

// A runtime whose requests `answer` answers, keeping them.
function serve(answer: (request: Request) => Response | Promise<Response>) {
  const requests: Request[] = [];
  const runtime = createRuntime({
    moduleMap: { app: { answer: 41 }, "app/extra": {} },
    installedPackages: { app: "1.0.0" },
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
  assert.equal(runtime.exec(await response.text()), 42);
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

test("load fetches a bundle and runs it to its value", async () => {
  const { requests, runtime } = serve(
    () => new Response(bundle('module.exports = require("app").answer + 1;')),
  );
  assert.equal(await runtime.load<number>("https://api.test/home"), 42);
  assert.equal(requests[0]!.url, "https://api.test/home");
  assert.ok(requests[0]!.headers.has("x-backtick-modules"));
});

test("a relative URL resolves against the runtime's origin", async () => {
  const requests: Request[] = [];
  const runtime = createRuntime({
    ...empty,
    origin: "https://api.test",
    fetch: (request) => {
      requests.push(request);
      return new Response(bundle("module.exports = 1;"));
    },
  });
  await runtime.load("/home");
  await runtime.fetch("/about");
  assert.deepEqual(
    requests.map((request) => request.url),
    ["https://api.test/home", "https://api.test/about"],
  );
});

// A runtime at `origin` whose requests come back as a bundle of 1, kept.
function at(origin?: string) {
  const requests: Request[] = [];
  const runtime = createRuntime({
    ...empty,
    ...(origin === undefined ? {} : { origin }),
    fetch: (request) => {
      requests.push(request);
      return new Response(bundle("module.exports = 1;"));
    },
  });
  return { requests, runtime };
}

test("a bundle reads the origin of the runtime that runs it", () => {
  const origin = bundle<string>("module.exports = module.runtime.origin;");
  const runtime = createRuntime({ ...empty, origin: "https://a.example" });
  assert.equal(runtime.exec(origin), "https://a.example");
  assert.equal(runtime.create().exec(origin), "https://a.example");
  const other = runtime.create({ origin: "https://b.example" });
  assert.equal(other.exec(origin), "https://b.example");
  assert.equal(createRuntime(empty).exec(origin), undefined);
});

test("init says what a request sends", async () => {
  const { requests, runtime } = at("https://api.test");
  await runtime.fetch("/save", { method: "POST", body: "data" });
  assert.equal(requests[0]!.method, "POST");
  assert.equal(await requests[0]!.text(), "data");
});

test("a Request is passed on as it is, its body included", async () => {
  const { requests, runtime } = at("https://api.test");
  await runtime.fetch(
    new Request("https://other.test/save", { method: "POST", body: "data" }),
  );
  assert.equal(requests[0]!.url, "https://other.test/save");
  assert.equal(requests[0]!.method, "POST");
  assert.equal(await requests[0]!.text(), "data");
});

test("init overrides what a Request says", async () => {
  const { requests, runtime } = at();
  await runtime.fetch(new Request("https://api.test/x", { method: "POST" }), {
    method: "PUT",
  });
  assert.equal(requests[0]!.method, "PUT");
});

test("a relative URL without an origin throws, naming the option", async () => {
  const { requests, runtime } = at();
  for (const url of ["/home", "home", "?tab=2", "//api.test/x", ""]) {
    await assert.rejects(runtime.load(url), {
      name: "TypeError",
      message: `Can't resolve "${url}": pass origin to createRuntime.`,
    });
  }
  assert.equal(requests.length, 0);
});

test("every relative form resolves against the origin, as URL resolves it", async () => {
  const { requests, runtime } = at("https://api.test");
  for (const url of ["/home", "home", "?tab=2", "//cdn.test/x", ""]) {
    await runtime.fetch(url);
  }
  await runtime.fetch(new URL("https://other.test/y"));
  assert.deepEqual(
    requests.map((request) => request.url),
    [
      "https://api.test/home",
      "https://api.test/home",
      "https://api.test/?tab=2",
      "https://cdn.test/x",
      "https://api.test/",
      "https://other.test/y",
    ],
  );
});

test("load refuses a response that isn't a bundle", async () => {
  const runtime = createRuntime({
    ...empty,
    fetch: () =>
      new Response("<!doctype html><title>502</title>", { status: 502 }),
  });
  await assert.rejects(runtime.load("https://api.test/home"), {
    name: "TypeError",
    message: "Not a bundle: the server answered 502.",
  });
});

test("load runs a refusal's bundle, whatever its status", async () => {
  const runtime = createRuntime({
    ...empty,
    fetch: () =>
      new Response(
        bundle(
          'const error = new Error("old build"); error.name = "UnsupportedModuleError"; throw error;',
        ),
        { status: 406 },
      ),
  });
  await assert.rejects(runtime.load("https://api.test/"), {
    name: "UnsupportedModuleError",
    message: "old build",
  });
});

test("a created runtime keeps its runtime's origin and fetch unless given", async () => {
  const { requests, runtime } = at("https://home.test");
  await runtime.create().load("/");
  await runtime.create({ origin: undefined }).load("/");
  await runtime.create({ origin: "https://app.test" }).load("/");
  // A script is untyped: what else it hands create is ignored.
  const ignoring = runtime.create({ moduleMap: {} } as Parameters<
    typeof runtime.create
  >[0]);
  assert.deepEqual(ignoring.modules, runtime.modules);
  await ignoring.load("/");
  assert.deepEqual(
    requests.map((request) => request.url),
    [
      "https://home.test/",
      "https://home.test/",
      "https://app.test/",
      "https://home.test/",
    ],
  );
});

test("a created runtime can send its requests its own way", async () => {
  const { requests, runtime } = at("https://home.test");
  const own: Request[] = [];
  const created = runtime.create({
    fetch: (request) => {
      own.push(request);
      return new Response(bundle("module.exports = 1;"));
    },
  });
  await created.load("/");
  assert.equal(requests.length, 0);
  assert.equal(own[0]!.url, "https://home.test/");
  assert.ok(own[0]!.headers.has("x-backtick-modules"));
});

test("the app's fetch decides what a refusal does", async () => {
  // the server, refusing this build
  const server = async (_request: Request) =>
    new Response("refused", { status: 406 });
  const updating = createRuntime({
    ...empty,
    fetch: async (request) => {
      const response = await server(request);
      return response.status === 406
        ? new Response(bundle('module.exports = "please update";'))
        : response;
    },
  });
  assert.equal(await updating.load("https://api.test/"), "please update");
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
    created.exec(bundle<number>('module.exports = require("app").answer + 1;')),
    42,
  );
});

test("exec refuses text without the bundler's pragma", () => {
  const runtime = createRuntime({ moduleMap: {}, installedPackages: {} });
  // What reaches an app besides a bundle: error pages, JSON, empty bodies,
  // some of which would run without a word.
  for (const text of [
    "<!doctype html><title>502</title>",
    '{"error":"invalid_token"}',
    "Internal Server Error",
    "",
    "null",
    '"use strict";\nmodule.exports = 1;',
  ]) {
    assert.throws(() => runtime.exec(text as Bundle<unknown>), {
      name: "TypeError",
      message: 'Not a bundle: it doesn\'t start with "// @backtickjs".',
    });
  }
});

test("exec ignores what follows the pragma", () => {
  const runtime = createRuntime({ moduleMap: {}, installedPackages: {} });
  const value = runtime.exec(
    '// @backtickjs future flags\n"use strict";\nmodule.exports = 1;' as Bundle<number>,
  );
  assert.equal(value, 1);
});

test("exec refuses a bundle with the pragma that isn't valid JavaScript", () => {
  const runtime = createRuntime({ moduleMap: {}, installedPackages: {} });
  assert.throws(
    () => runtime.exec(bundle("module.exports = <;")),
    (error) =>
      error instanceof TypeError &&
      error.cause instanceof SyntaxError &&
      error.message.startsWith("The bundle isn't valid JavaScript: "),
  );
});
