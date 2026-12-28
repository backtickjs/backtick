import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { build } from "@backtickjs/bundler";
import { createRuntime, prelude, runtime } from "@backtickjs/core";
const $module_1 = {
  id: "2ox8obf0xfhfq:13:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    answer: require("app").answer\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAYmB;IACRA,MAAA,EAAAC,OAAA,QAAAD;CAAA","names":["answer","require"],"ignoreList":[],"sources":["bundler/runtime.test.tsx"]}',
  params: [],
  dependencies: ["app"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "2ox8obf0xfhfq:53:34",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { answer } = $prelude0();\n    return answer + 1;\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAoDqCA,SAAA;;WAAAC,MAAM,GAAG,CAAC;CAAA","names":["$prelude0","answer"],"ignoreList":[],"sources":["bundler/runtime.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_3 = {
  id: "2ox8obf0xfhfq:56:6",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0().load("https://app.example/screen");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAuDSA,QAAA,IAAAA,QAAA,EAAQ,CAACC,IAAI,CAAC,4BAA4B,CAAC","names":["$splice0","load"],"ignoreList":[],"sources":["bundler/runtime.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_4 = {
  id: "2ox8obf0xfhfq:66:33",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAiEoCA,QAAA,IAAAA,QAAA,EAAQ","names":["$splice0"],"ignoreList":[],"sources":["bundler/runtime.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_5 = {
  id: "2ox8obf0xfhfq:68:33",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1) => $splice0().exec($splice1());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAmEoC,CAAAA,QAAA,EAAAC,QAAA,KAAAD,QAAA,EAAQ,CAACE,IAAI,CAACD,QAAA,EAAM,CAAC","names":["$splice0","$splice1","exec"],"ignoreList":[],"sources":["bundler/runtime.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
const $module_6 = {
  id: "2ox8obf0xfhfq:73:32",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => () => $splice0();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAwEmCA,QAAA,UAAMA,QAAA,EAAQ","names":["$splice0"],"ignoreList":[],"sources":["bundler/runtime.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_7 = {
  id: "2ox8obf0xfhfq:81:39",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => 1;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAgF0C,OAAC","names":[],"ignoreList":[],"sources":["bundler/runtime.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "function",
};
// What an app provides, for a bundle to import.
const cs = prelude.cs;
async function bundleOf(value) {
  const { code } = await build({ input: value, modules: { app: "1.0.0" } });
  return code;
}
// A runtime providing `app`, whose requests are recorded and answered with
// `bundles` by path.
function appRuntime(bundles) {
  const requests = [];
  const runtime = createRuntime({
    moduleMap: { app: { answer: 41 } },
    installedPackages: { app: "1.0.0" },
    fetch(request) {
      requests.push(request);
      return new Response(bundles[new URL(request.url).pathname]);
    },
  });
  return { runtime, requests };
}
// A bundle run as a page runs one: no runtime, a `require` of its own.
function runOnPage(code) {
  const module = { exports: {} };
  new Function("module", "exports", "require", code)(
    module,
    module.exports,
    () => ({ answer: 41 }),
  );
  return module.exports;
}
describe("$runtime", () => {
  it("loads a bundle through the runtime that ran the script", async () => {
    const screen = await bundleOf(cs.create($module_2, [$prelude_1]));
    const { runtime: app, requests } = appRuntime({ "/screen": screen });
    const root = await bundleOf(cs.create($module_3, [runtime]));
    assert.equal(await app.exec(root), 42);
    assert.equal(
      requests[0].headers.get("x-backtick-modules"),
      '{"app":"1.0.0"}',
    );
  });
  it("is the same runtime in a bundle run with $runtime.exec", async () => {
    const inner = await bundleOf(cs.create($module_4, [runtime]));
    const { runtime: app } = appRuntime({});
    const outer = await bundleOf(cs.create($module_5, [runtime, inner]));
    assert.equal(app.exec(outer), app);
  });
  it("throws as the bundle starts where nothing provides one", async () => {
    const root = await bundleOf(cs.create($module_6, [runtime]));
    assert.throws(
      () => runOnPage(root),
      /\$runtime is missing: run this bundle with createRuntime/,
    );
  });
  it("is declared only in a bundle that reads it", async () => {
    assert.doesNotMatch(await bundleOf(cs.create($module_7, [])), /\$runtime/);
  });
});
