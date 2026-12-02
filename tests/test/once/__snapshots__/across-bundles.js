import assert from "node:assert/strict";
import { it } from "node:test";
import { bundler } from "@backtickjs/bundler";
import { cs, createRuntime } from "@backtickjs/core";
const $module0 = {
  id: "e8785maxi9x6:22:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    count: 0\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAqBiB,OAAC;IAAEA,KAAK,EAAE;CAAG,CAAC","names":["count"],"ignoreList":[],"sources":["once/across-bundles.test.tsx"]}',
  params: [],
  scope: "module",
};
const $module1 = {
  id: "e8785maxi9x6:23:13",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAsBgBA,QAAA,IAAAA,QAAA,EAAM","names":["$splice0"],"ignoreList":[],"sources":["once/across-bundles.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  scope: "module",
};
const $module2 = {
  id: "e8785maxi9x6:24:16",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAuBmBA,QAAA,IAAAA,QAAA,EAAM","names":["$splice0"],"ignoreList":[],"sources":["once/across-bundles.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  scope: "module",
};
const $module3 = {
  id: "e8785maxi9x6:43:9",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    label: "box"\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA0CY,OAAC;IAAEA,KAAK,EAAE;CAAO,CAAC","names":["label"],"ignoreList":[],"sources":["once/across-bundles.test.tsx"]}',
  params: [],
  scope: "function",
};
const $module4 = {
  id: "e8785maxi9x6:53:36",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1) => [$splice0(), $splice1()];\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAoDuC,CAAAA,QAAA,EAAAC,QAAA,MAACD,QAAA,EAAE,EAAEC,QAAA,EAAE,CAAC","names":["$splice0","$splice1"],"ignoreList":[],"sources":["once/across-bundles.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  scope: "function",
};
const $module5 = {
  id: "e8785maxi9x6:55:28",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => [$splice0()];\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAsD+BA,QAAA,KAACA,QAAA,EAAE,CAAC","names":["$splice0"],"ignoreList":[],"sources":["once/across-bundles.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  scope: "function",
};
// An app's bundles share what its module-level scripts make, as an app's
// chunks share its modules: two routes that splice one module-level store get
// one store, as one runtime runs them, with one cache. A bundle run by a
// runtime of its own has its own.
async function run(
  input,
  runtime = createRuntime({
    moduleMap: {},
    installedPackages: {},
  }),
) {
  const bundle = await bundler.build({ input, modules: {} });
  const { code } = bundle.generate();
  return runtime.exec(code);
}
const store = cs.create($module0, []);
const home = cs.create($module1, [store]);
const details = cs.create($module2, [store]);
it("two bundles of an app share a value", async () => {
  const runtime = createRuntime({
    moduleMap: {},
    installedPackages: {},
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
function box() {
  return cs.create($module3, []);
}
const a = box();
const b = box();
it("a value made in a function is each bundle's own", async () => {
  const runtime = createRuntime({
    moduleMap: {},
    installedPackages: {},
  });
  const [first, second] = await run(cs.create($module4, [a, b]), runtime);
  assert.notEqual(first, second);
  const [again] = await run(cs.create($module5, [a]), runtime);
  assert.notEqual(again, first);
});
