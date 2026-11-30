import assert from "node:assert/strict";
import { it } from "node:test";
import { bundler } from "@backtickjs/bundler";
import { cs, type Client, createRuntime, type Runtime } from "@backtickjs/core";

// An app's bundles share what its module-level scripts make, as an app's
// chunks share its modules: two routes that splice one module-level store get
// one store, as one runtime runs them, with one cache. A bundle run by a
// runtime of its own has its own.
async function run<T>(
  input: Client<T>,
  runtime: Runtime = createRuntime({
    moduleMap: {},
    installedPackages: {},
    load: async (input, init, runtime) => {
      const response = await runtime.fetch(input, init);
      return runtime.exec(await response.text());
    },
  }),
): Promise<T> {
  const bundle = await bundler.build({ input, modules: {} });
  const { code } = bundle.generate();
  return runtime.exec(code) as Promise<T>;
}

const store = cs.lift(0 || (() => ({ count: 0 }))());
const home = cs.lift(0 || (() => (cs.splice((store))))());
const details = cs.lift(0 || (() => (cs.splice((store))))());

it("two bundles of an app share a value", async () => {
  const runtime = createRuntime({
    moduleMap: {},
    installedPackages: {},
    load: async (input, init, runtime) => {
      const response = await runtime.fetch(input, init);
      return runtime.exec(await response.text());
    },
  });
  const homeStore = await run(home, runtime);
  const detailsStore = await run(details, runtime);
  assert.equal(homeStore, detailsStore);
});

it("a bundle run alone has its own", async () => {
  assert.notEqual(await run(home), await run(details));
});

// A `cs` written in a function runs each call: what it makes is each bundle's
// own, as a function's locals are each call's.
function box(): Client<{ label: string }> {
  return cs.lift(0 || (() => ({ label: "box" }))());
}
const a = box();
const b = box();

it("a value made in a function is each bundle's own", async () => {
  const runtime = createRuntime({
    moduleMap: {},
    installedPackages: {},
    load: async (input, init, runtime) => {
      const response = await runtime.fetch(input, init);
      return runtime.exec(await response.text());
    },
  });
  const [first, second] = await run(cs.lift(0 || (() => [(cs.splice((a))), (cs.splice((b)))])()), runtime);
  assert.notEqual(first, second);
  const [again] = await run(cs.lift(0 || (() => [(cs.splice((a)))])()), runtime);
  assert.notEqual(again, first);
});
