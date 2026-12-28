import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "1m5krernubo7q:6:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createRoot: require("solid-js").createRoot\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAKmB;IACRA,UAAA,EAAAC,OAAA,aAAAD;CAAA","names":["createRoot","require"],"ignoreList":[],"sources":["expressions/undefined-binding.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "1m5krernubo7q:16:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { createRoot } = $prelude0();\n    return createRoot(() => {\n        const undefined = 1;\n        return undefined;\n    });\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAeWA,SAAA;;WAAAC,UAAU,CAAC;QACZ,MAAMC,SAAS,GAAG,CAAC;QACnB,OAAOA,SAAS;IAClB,CAAC,CAAC;CAAA","names":["$prelude0","createRoot","undefined"],"ignoreList":[],"sources":["expressions/undefined-binding.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_3 = {
  id: "1m5krernubo7q:25:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { createRoot } = $prelude0();\n    return createRoot(() => (undefined => undefined + 1)(2));\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAwBWA,SAAA;;WAAAC,UAAU,CAAC,MAAM,CAAEC,SAAiB,IAAKA,SAAS,GAAG,CAAC,EAAE,CAAC,CAAC,CAAC;CAAA","names":["$prelude0","createRoot","undefined"],"ignoreList":[],"sources":["expressions/undefined-binding.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_4 = {
  id: "1m5krernubo7q:34:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { createRoot } = $prelude0();\n    return createRoot(() => {\n        {\n            const undefined = 1;\n        }\n        return undefined;\n    });\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAiCWA,SAAA;;WAAAC,UAAU,CAAC;QACZ;YACE,MAAMC,SAAS,GAAG,CAAC;QACrB;QACA,OAAOA,SAAS;IAClB,CAAC,CAAC;CAAA","names":["$prelude0","createRoot","undefined"],"ignoreList":[],"sources":["expressions/undefined-binding.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const cs = prelude.cs;
// A script may bind `undefined`, as a JavaScript function may: in its scope the
// name is that binding, and outside it `undefined` is the value it always is.
describe("a script's own `undefined`", () => {
  it("is what it was bound to, in its scope", async () => {
    assert.equal(await evaluate(cs.create($module_2, [$prelude_1])), 1);
    assert.equal(await evaluate(cs.create($module_3, [$prelude_1])), 3);
  });
  it("leaves `undefined` the value outside it", async () => {
    assert.equal(await evaluate(cs.create($module_4, [$prelude_1])), undefined);
  });
});
