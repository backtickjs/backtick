import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { build } from "@backtickjs/bundler";
import { createRuntime, prelude, runtime } from "@backtickjs/core";
const $module_1 = {
  id: "ckalkbmt7qvp",
  code: '(module, exports, require) => {\nexports.default = () => ({\n    answer: require("app").answer\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";kBAYmB;IACRA,MAAA,EAAAC,OAAA,QAAAD;CAAA","names":["answer","require"],"ignoreList":[],"sources":["bundler/runtime.test.tsx"]}',
  params: [],
  dependencies: ["app"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "3g27813q3ax1a",
  code: "(module, exports, require) => {\nexports.default = $prelude0 => {\n    const { answer } = $prelude0();\n    return answer + 1;\n};\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBAyCqCA,SAAA;;WAAAC,MAAM,GAAG,CAAC;CAAA","names":["$prelude0","answer"],"ignoreList":[],"sources":["bundler/runtime.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_3 = {
  id: "3mm3z90ahuee4",
  code: '(module, exports, require) => {\nexports.default = $splice0 => $splice0().load("https://app.example/screen");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";kBA4CSA,QAAA,IAAAA,QAAA,EAAQ,CAACC,IAAI,CAAC,4BAA4B,CAAC","names":["$splice0","load"],"ignoreList":[],"sources":["bundler/runtime.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_4 = {
  id: "1rt89tfst9bbp",
  code: "(module, exports, require) => {\nexports.default = $splice0 => $splice0();\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBAsDoCA,QAAA,IAAAA,QAAA,EAAQ","names":["$splice0"],"ignoreList":[],"sources":["bundler/runtime.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_5 = {
  id: "158y1otl4553r",
  code: "(module, exports, require) => {\nexports.default = ($splice0, $splice1) => $splice0().exec($splice1());\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBAwDoC,CAAAA,QAAA,EAAAC,QAAA,KAAAD,QAAA,EAAQ,CAACE,IAAI,CAACD,QAAA,EAAM,CAAC","names":["$splice0","$splice1","exec"],"ignoreList":[],"sources":["bundler/runtime.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
const $module_6 = {
  id: "i0qezl17veha",
  code: "(module, exports, require) => {\nexports.default = () => 1;\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBA6D0C,OAAC","names":[],"ignoreList":[],"sources":["bundler/runtime.test.tsx"]}',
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
  it("is only in a bundle that reads it", async () => {
    assert.doesNotMatch(await bundleOf(cs.create($module_6, [])), /runtime/);
  });
});
