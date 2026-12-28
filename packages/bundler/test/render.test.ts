import assert from "node:assert/strict";
import { test } from "node:test";
import {
  type Bundle,
  type Client,
  create,
  createJsxElement,
  createRuntime,
  prelude,
} from "@backtickjs/core";
import { Hono } from "hono";
import { createRender } from "../dist/index.js";
import { UnsupportedModuleError } from "../dist/UnsupportedModuleError.js";

const cs = prelude`
  import { greet } from "app";
`;

const greet = cs`greet`;

const request = (modules?: string) =>
  new Request("http://app.test/", {
    headers: modules === undefined ? {} : { "x-backtick-modules": modules },
  });

const phone = JSON.stringify({ app: "1.0.0" });

// What `onRefusal` is called with.
const calls: { error: Error; request: Request }[] = [];
const render = createRender({
  onRefusal: (error, request) => calls.push({ error, request }),
});

// What `render` answers `request` with, and what `onRefusal` was called with.
async function refused(request: Request, input: Client<unknown> = greet) {
  calls.length = 0;
  const response = await render(request, input);
  assert.equal(calls.length, 1);
  assert.equal(calls[0]!.request, request);
  return { response, error: calls[0]!.error };
}

test("a render is its input bundled as CommonJS for the client's modules", async () => {
  const response = await render(request(phone), cs`greet("world")`);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("content-type"), "text/javascript");
  assert.match(await response.text(), /require\("app"/);
});

test("a render keeps every cookie the route sets", async () => {
  const headers = new Headers();
  headers.append("set-cookie", "a=1");
  headers.append("set-cookie", "b=2");
  const response = await render(request(phone), greet, { headers });
  assert.deepEqual(response.headers.getSetCookie(), ["a=1", "b=2"]);
});

test("renders are never stored", async () => {
  const response = await render(request(phone), greet);
  assert.equal(response.headers.get("cache-control"), "no-store");
});

test("a render answers with the status it's given", async () => {
  const response = await render(request(phone), greet, { status: 404 });
  assert.equal(response.status, 404);
  assert.equal(response.headers.get("content-type"), "text/javascript");
});

test("the route's headers win over a render's own", async () => {
  const response = await render(request(phone), greet, {
    headers: { "cache-control": "max-age=60", "set-cookie": "seen=1" },
  });
  assert.equal(response.headers.get("cache-control"), "max-age=60");
  assert.equal(response.headers.get("set-cookie"), "seen=1");
  assert.equal(response.headers.get("content-type"), "text/javascript");
});

// What an app's `exec` throws for a response: a refusal's bundle runs to its
// error.
async function thrownBy(response: Response): Promise<Error> {
  const runtime = createRuntime({
    moduleMap: {},
    installedPackages: {},
  });
  const text = await response.text();
  try {
    runtime.exec(text as Bundle<never>);
  } catch (error) {
    return error as Error;
  }
  assert.fail("ran");
}

test("a request that doesn't say what the app has is answered with a 400 that throws why", async () => {
  const { response } = await refused(request());
  assert.equal(response.status, 400);
  assert.equal(response.headers.get("content-type"), "text/javascript");
  assert.equal(response.headers.get("cache-control"), "no-store");
  const text = await response.clone().text();
  assert.ok(text.startsWith('// @backtickjs\n"use strict";\n'));
  const thrown = await thrownBy(response);
  assert.equal(thrown.name, "Error");
  assert.match(
    thrown.message,
    /^The request has no x-backtick-modules header\./,
  );
});

test("modules that aren't JSON are answered with a 400 that throws why", async () => {
  const { response, error } = await refused(request("{"));
  assert.equal(response.status, 400);
  assert.ok(error.cause instanceof SyntaxError);
  const { message } = await thrownBy(response);
  assert.match(message, /^The x-backtick-modules header isn't JSON: /);
});

test("a version that isn't one is answered with a 400 that throws why", async () => {
  const { response } = await refused(request('{"app": "not-semver"}'));
  assert.equal(response.status, 400);
  assert.match(
    (await thrownBy(response)).message,
    /^The x-backtick-modules header isn't \{ specifier: version \}/,
  );
});

test("a module a script requires and the app doesn't have is answered with a 406 that throws why", async () => {
  const { response, error } = await refused(
    request(phone),
    cs`() => require("semver").valid("1.0.0")`,
  );
  assert.equal(response.status, 406);
  assert.ok(error instanceof UnsupportedModuleError);
  const thrown = await thrownBy(response);
  assert.equal(thrown.name, "UnsupportedModuleError");
  assert.match(
    thrown.message,
    /^The bundle requires "semver", which isn't in the app's moduleMap\./,
  );
});

test("getModules gives the client's modules in place of the header", async () => {
  const seen: Request[] = [];
  const render = createRender({
    getModules: async (request) => {
      seen.push(request);
      return { app: "1.0.0" };
    },
  });
  const sent = request();
  const response = await render(sent, cs`greet("world")`);
  assert.equal(response.status, 200);
  assert.deepEqual(seen, [sent]);
  assert.match(await response.text(), /require\("app"/);
});

test("what getModules throws is answered with a 400 that throws it", async () => {
  const unknown = new Error("Unknown build: update the app.");
  const calls: Error[] = [];
  const render = createRender({
    getModules: async () => {
      throw unknown;
    },
    onRefusal: (error) => calls.push(error),
  });
  const response = await render(request(), greet);
  assert.equal(response.status, 400);
  assert.deepEqual(calls, [unknown]);
  const thrown = await thrownBy(response);
  assert.equal(thrown.name, "Error");
  assert.equal(thrown.message, unknown.message);
});

test("a client without a module the bundle needs is answered with a 406 that throws its name", async () => {
  const { response, error } = await refused(request("{}"));
  assert.ok(error instanceof UnsupportedModuleError);
  assert.equal(response.status, 406);
  // The app's runtime runs the refusal: what it throws carries the name.
  const thrown = await thrownBy(response);
  assert.equal(thrown.name, "UnsupportedModuleError");
  assert.equal(thrown.message, error.message);
});

test("a module refuseModule refuses is answered with a 406 that throws its name", async () => {
  const calls: Error[] = [];
  const render = createRender({
    onRefusal: (error) => calls.push(error),
    refuseModule: ({ specifier, version }) =>
      specifier === "app" && version === "1.0.0"
        ? "app 1.0.0 is unsafe"
        : undefined,
  });
  const response = await render(request(phone), greet);
  assert.equal(response.status, 406);
  const thrown = await thrownBy(response);
  assert.equal(thrown.name, "UnsupportedModuleError");
  assert.equal(
    thrown.message,
    'The bundle requires "app@1.0.0", refused: app 1.0.0 is unsafe',
  );
  assert.ok(calls[0] instanceof UnsupportedModuleError);
  // another version is allowed
  const allowed = await render(
    request(JSON.stringify({ app: "1.1.0" })),
    greet,
  );
  assert.equal(allowed.status, 200);
});

test("what the bundler rejects in the server's code is thrown, not refused", async () => {
  // A client tag drawn on the host: the server's mistake, not the request's.
  calls.length = 0;
  await assert.rejects(
    () => render(request(phone), cs`${createJsxElement("br", {})}`),
    (error) => error instanceof Error && /`<br>`/.test(error.message),
  );
  assert.equal(calls.length, 0);
});

test("a refusal keeps the route's headers, at its own status", async () => {
  const response = await render(request("{}"), greet, {
    status: 200,
    headers: { "set-cookie": "seen=1" },
  });
  assert.equal(response.status, 406);
  assert.equal(response.headers.get("set-cookie"), "seen=1");
});

test("a refusal is never stored, whatever the route caches", async () => {
  // One client's refusal, stored against the route's URL, would be served to
  // every client after it.
  const response = await render(request("{}"), greet, {
    headers: {
      "cache-control": "public, max-age=3600",
      "content-type": "application/javascript",
    },
  });
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.equal(response.headers.get("content-type"), "text/javascript");
});

test("a refusal's status line is its own, not the route's", async () => {
  const response = await render(request("{}"), greet, {
    status: 404,
    statusText: "Not Found",
  });
  assert.equal(response.status, 406);
  assert.equal(response.statusText, "");
});

test("a render that isn't refused calls no onRefusal", async () => {
  calls.length = 0;
  await render(request(phone), greet);
  assert.equal(calls.length, 0);
});

test("a refusal is answered on any Fetch server, Hono's default handler included", async () => {
  // As an app with no `onError` serves it: nothing is thrown.
  const app = new Hono();
  app.get("/", (context) => render(context.req.raw, greet));
  const response = await app.request("/", {
    headers: { "x-backtick-modules": "{}" },
  });
  assert.equal(response.status, 406);
  const { name } = await thrownBy(response);
  assert.equal(name, "UnsupportedModuleError");
});

test("without onRefusal, each is logged as one line", async (t) => {
  const logged = t.mock.method(console, "error", () => {});
  await createRender()(request(), greet);
  await createRender()(request("{}"), greet);
  assert.deepEqual(
    logged.mock.calls.map((call) => call.arguments),
    [
      [
        "/: The request has no x-backtick-modules header. Fetch with runtime.fetch, which sends it.",
      ],
      [
        '/: The bundle requires "app", which isn\'t in the app\'s moduleMap. Add it there, or check `supports("app", "*")` for builds already out.',
      ],
    ],
  );
});

test("what onRefusal throws is thrown", async () => {
  const failing = createRender({
    onRefusal: () => {
      throw new Error("logging is down");
    },
  });
  await assert.rejects(() => failing(request("{}"), greet), /logging is down/);
});

test("an async onRefusal is awaited before the answer", async () => {
  let reported = false;
  const reporting = createRender({
    onRefusal: async () => {
      await new Promise((resolve) => setTimeout(resolve, 10));
      reported = true;
    },
  });
  await reporting(request("{}"), greet);
  assert.ok(reported);
  const failing = createRender({
    onRefusal: () => Promise.reject(new Error("logging is down")),
  });
  await assert.rejects(() => failing(request("{}"), greet), /logging is down/);
});

test("a refusal's message and name cross as they are", async () => {
  // A module's specifier is in its refusal's message.
  const tricky = create(
    {
      id: "tricky:1:0",
      scope: "module",
      code: "(module, exports, require) => {}",
      map: "{}",
      params: [],
      dependencies: ['a "quoted"\nline `ticked` ${x}'],
    },
    [],
  ) as unknown as Client<unknown>;
  const { response, error } = await refused(request("{}"), tricky);
  const thrown = await thrownBy(response);
  assert.equal(thrown.name, "UnsupportedModuleError");
  assert.equal(thrown.message, error.message);
  assert.match(thrown.message, /a "quoted"\nline `ticked` \$\{x\}/);
});

test("an error a server component throws passes through as it is", async () => {
  calls.length = 0;
  const broken = new Error("broken");
  const Broken = () => {
    throw broken;
  };
  await assert.rejects(
    () => render(request(phone), cs`${createJsxElement(Broken, {})}`),
    (error) => error === broken,
  );
  assert.equal(calls.length, 0);
});

test("an error keeps its name when a minifier renames its class", async () => {
  // as a minifier leaves it: the class's own name shortened
  Object.defineProperty(UnsupportedModuleError, "name", { value: "t" });
  const { response } = await refused(request("{}"));
  const { name } = await thrownBy(response);
  assert.equal(name, "UnsupportedModuleError");
});
