import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { build } from "@backtickjs/bundler";
import { createRuntime, prelude, runtime } from "@backtickjs/core";
const $module_1 = {
  id: "8z0u67ma88q7:13:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    answer: require("app").answer\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAYmB;IACRA,MAAA,EAAAC,OAAA,QAAAD;CAAA","names":["answer","require"],"ignoreList":[],"sources":["bundler/runtime-exec.test.tsx"]}',
  params: [],
  dependencies: ["app"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "8z0u67ma88q7:39:33",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { answer } = $prelude0();\n    return answer + 1;\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAsCoCA,SAAA;;WAAAC,MAAM,GAAG,CAAC;CAAA","names":["$prelude0","answer"],"ignoreList":[],"sources":["bundler/runtime-exec.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_3 = {
  id: "8z0u67ma88q7:44:33",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { answer } = $prelude0();\n    return answer + 1;\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA2CoCA,SAAA;;WAAAC,MAAM,GAAG,CAAC;CAAA","names":["$prelude0","answer"],"ignoreList":[],"sources":["bundler/runtime-exec.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_4 = {
  id: "8z0u67ma88q7:52:34",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { answer } = $prelude0();\n    return answer + 1;\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAmDqCA,SAAA;;WAAAC,MAAM,GAAG,CAAC;CAAA","names":["$prelude0","answer"],"ignoreList":[],"sources":["bundler/runtime-exec.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_5 = {
  id: "8z0u67ma88q7:53:33",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1) => $splice0().exec($splice1());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAoDoC,CAAAA,QAAA,EAAAC,QAAA,KAAAD,QAAA,EAAQ,CAACE,IAAI,CAACD,QAAA,EAAM,CAAC","names":["$splice0","$splice1","exec"],"ignoreList":[],"sources":["bundler/runtime-exec.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
const $module_6 = {
  id: "8z0u67ma88q7:59:34",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { answer } = $prelude0();\n    return answer + 1;\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA0DqCA,SAAA;;WAAAC,MAAM,GAAG,CAAC;CAAA","names":["$prelude0","answer"],"ignoreList":[],"sources":["bundler/runtime-exec.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_7 = {
  id: "8z0u67ma88q7:60:33",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1) => $splice0().exec($splice1());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA2DoC,CAAAA,QAAA,EAAAC,QAAA,KAAAD,QAAA,EAAQ,CAACE,IAAI,CAACD,QAAA,EAAM,CAAC","names":["$splice0","$splice1","exec"],"ignoreList":[],"sources":["bundler/runtime-exec.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
// What an app provides beside Solid, for a bundle to import.
const cs = prelude.cs;
async function bundleCjs(value) {
  const { code } = await build({ input: value, modules: { app: "1.0.0" } });
  return code;
}
// A runtime providing `app`, or nothing.
const withApp = () =>
  createRuntime({
    moduleMap: { app: { answer: 41 } },
    installedPackages: { app: "1.0.0" },
  });
const withNothing = () =>
  createRuntime({ moduleMap: {}, installedPackages: {} });
describe("a runtime's exec", () => {
  it("runs CommonJS with require answered from the module map", async () => {
    const root = await bundleCjs(cs.create($module_2, [$prelude_1]));
    assert.equal(withApp().exec(root), 42);
  });
  it("refuses a module the map doesn't provide", async () => {
    const root = await bundleCjs(cs.create($module_3, [$prelude_1]));
    assert.throws(
      () => withNothing().exec(root),
      /requires "app", which isn't in the moduleMap/,
    );
  });
  it("hands the bundles a script runs with $runtime.exec the same modules", async () => {
    const inner = await bundleCjs(cs.create($module_4, [$prelude_1]));
    const root = await bundleCjs(cs.create($module_5, [runtime, inner]));
    const value = withApp().exec(root);
    assert.equal(value, 42);
  });
  it("refuses a module the map doesn't provide to the bundles $runtime.exec runs", async () => {
    const inner = await bundleCjs(cs.create($module_6, [$prelude_1]));
    const root = await bundleCjs(cs.create($module_7, [runtime, inner]));
    assert.throws(
      () => withNothing().exec(root),
      /requires "app", which isn't in the moduleMap/,
    );
  });
});
