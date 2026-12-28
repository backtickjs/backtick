import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "ool7jw6m00bu:6:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAKiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["expressions/undefined-binding.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "ool7jw6m00bu:14:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0().createRoot(() => {\n    const undefined = 1;\n    return undefined;\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAaWA,QAAA,IAAAA,QAAA,EAAM,CAACC,UAAU,CAAC;IACnB,MAAMC,SAAS,GAAG,CAAC;IACnB,OAAOA,SAAS;AAClB,CAAC,CAAC","names":["$splice0","createRoot","undefined"],"ignoreList":[],"sources":["expressions/undefined-binding.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_3 = {
  id: "ool7jw6m00bu:23:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0().createRoot(() => (undefined => undefined + 1)(2));\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAsBWA,QAAA,IAAAA,QAAA,EAAM,CAACC,UAAU,CAAC,MAAM,CAAEC,SAAiB,IAAKA,SAAS,GAAG,CAAC,EAAE,CAAC,CAAC,CAAC","names":["$splice0","createRoot","undefined"],"ignoreList":[],"sources":["expressions/undefined-binding.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_4 = {
  id: "ool7jw6m00bu:32:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0().createRoot(() => {\n    {\n        const undefined = 1;\n    }\n    return undefined;\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA+BWA,QAAA,IAAAA,QAAA,EAAM,CAACC,UAAU,CAAC;IACnB;QACE,MAAMC,SAAS,GAAG,CAAC;IACrB;IACA,OAAOA,SAAS;AAClB,CAAC,CAAC","names":["$splice0","createRoot","undefined"],"ignoreList":[],"sources":["expressions/undefined-binding.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const Solid = cs.create($module_1, []);
// A script may bind `undefined`, as a JavaScript function may: in its scope the
// name is that binding, and outside it `undefined` is the value it always is.
describe("a script's own `undefined`", () => {
  it("is what it was bound to, in its scope", async () => {
    assert.equal(await evaluate(cs.create($module_2, [Solid])), 1);
    assert.equal(await evaluate(cs.create($module_3, [Solid])), 3);
  });
  it("leaves `undefined` the value outside it", async () => {
    assert.equal(await evaluate(cs.create($module_4, [Solid])), undefined);
  });
});
