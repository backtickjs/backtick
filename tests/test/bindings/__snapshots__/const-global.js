import assert from "node:assert/strict";
import { it } from "node:test";
import { prelude } from "@backtickjs/core";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "1xe95re2rigiw:6:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createRoot: require("solid-js").createRoot\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAKmB;IACRA,UAAA,EAAAC,OAAA,aAAAD;CAAA","names":["createRoot","require"],"ignoreList":[],"sources":["bindings/const-global.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "1xe95re2rigiw:24:30",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { createRoot } = $prelude0();\n    return createRoot(() => CLIENT_FLAG);\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAuBiCA,SAAA;;WAAAC,UAAU,CAAC,MAAMC,WAAW,CAAC;CAAA","names":["$prelude0","createRoot","CLIENT_FLAG"],"ignoreList":[],"sources":["bindings/const-global.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const cs = prelude.cs;
Object.assign(globalThis, { CLIENT_FLAG: true });
// A host binding of the same name hides the global only where it is in scope.
export function elsewhere(CLIENT_FLAG) {
  return CLIENT_FLAG;
}
it("reads a global the project declares with const", async () => {
  assert.equal(await evaluate(cs.create($module_2, [$prelude_1])), true);
});
