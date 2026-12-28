import assert from "node:assert/strict";
import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "rfun6xvwyjge:6:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAKiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["bindings/const-global.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "rfun6xvwyjge:22:30",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0().createRoot(() => CLIENT_FLAG);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAqBiCA,QAAA,IAAAA,QAAA,EAAM,CAACC,UAAU,CAAC,MAAMC,WAAW,CAAC","names":["$splice0","createRoot","CLIENT_FLAG"],"ignoreList":[],"sources":["bindings/const-global.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const Solid = cs.create($module_1, []);
Object.assign(globalThis, { CLIENT_FLAG: true });
// A host binding of the same name hides the global only where it is in scope.
export function elsewhere(CLIENT_FLAG) {
  return CLIENT_FLAG;
}
it("reads a global the project declares with const", async () => {
  assert.equal(await evaluate(cs.create($module_2, [Solid])), true);
});
