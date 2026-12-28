import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { build } from "@backtickjs/bundler";
import { createRuntime, cs, runtime } from "@backtickjs/core";
const $module_1 = {
  id: "30e739f5vvcc1:13:15",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("app").answer;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAYkB,MAAAA,OAAO,CAAC,KAAK,CAAC,CAACC,MAAM","names":["require","answer"],"ignoreList":[],"sources":["bundler/runtime-exec.test.tsx"]}',
  params: [],
  dependencies: ["app"],
  scope: "module",
};
const $module_2 = {
  id: "30e739f5vvcc1:37:33",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0() + 1;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAoCoCA,QAAA,IAAAA,QAAA,EAAO,GAAG,CAAC","names":["$splice0"],"ignoreList":[],"sources":["bundler/runtime-exec.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_3 = {
  id: "30e739f5vvcc1:42:33",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0() + 1;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAyCoCA,QAAA,IAAAA,QAAA,EAAO,GAAG,CAAC","names":["$splice0"],"ignoreList":[],"sources":["bundler/runtime-exec.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_4 = {
  id: "30e739f5vvcc1:50:34",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0() + 1;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAiDqCA,QAAA,IAAAA,QAAA,EAAO,GAAG,CAAC","names":["$splice0"],"ignoreList":[],"sources":["bundler/runtime-exec.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_5 = {
  id: "30e739f5vvcc1:51:33",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1) => $splice0().exec($splice1());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAkDoC,CAAAA,QAAA,EAAAC,QAAA,KAAAD,QAAA,EAAQ,CAACE,IAAI,CAACD,QAAA,EAAM,CAAC","names":["$splice0","$splice1","exec"],"ignoreList":[],"sources":["bundler/runtime-exec.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
const $module_6 = {
  id: "30e739f5vvcc1:57:34",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0() + 1;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAwDqCA,QAAA,IAAAA,QAAA,EAAO,GAAG,CAAC","names":["$splice0"],"ignoreList":[],"sources":["bundler/runtime-exec.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_7 = {
  id: "30e739f5vvcc1:58:33",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1) => $splice0().exec($splice1());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAyDoC,CAAAA,QAAA,EAAAC,QAAA,KAAAD,QAAA,EAAQ,CAACE,IAAI,CAACD,QAAA,EAAM,CAAC","names":["$splice0","$splice1","exec"],"ignoreList":[],"sources":["bundler/runtime-exec.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
// What an app provides beside Solid, for a bundle to import.
const answer = cs.create($module_1, []);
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
    const root = await bundleCjs(cs.create($module_2, [answer]));
    assert.equal(withApp().exec(root), 42);
  });
  it("refuses a module the map doesn't provide", async () => {
    const root = await bundleCjs(cs.create($module_3, [answer]));
    assert.throws(
      () => withNothing().exec(root),
      /requires "app", which isn't in the moduleMap/,
    );
  });
  it("hands the bundles a script runs with $runtime.exec the same modules", async () => {
    const inner = await bundleCjs(cs.create($module_4, [answer]));
    const root = await bundleCjs(cs.create($module_5, [runtime, inner]));
    const value = withApp().exec(root);
    assert.equal(value, 42);
  });
  it("refuses a module the map doesn't provide to the bundles $runtime.exec runs", async () => {
    const inner = await bundleCjs(cs.create($module_6, [answer]));
    const root = await bundleCjs(cs.create($module_7, [runtime, inner]));
    assert.throws(
      () => withNothing().exec(root),
      /requires "app", which isn't in the moduleMap/,
    );
  });
});
