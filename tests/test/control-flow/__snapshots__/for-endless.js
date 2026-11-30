import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "3ngqo6c7ftbuv:6:19",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => () => {\n    let i = 0;\n    for (;;) {\n        if (i === 4) {\n            break;\n        }\n        i = i + 1;\n    }\n    return i;\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAKsB;IACpB,IAAIA,CAAC,GAAG,CAAC;IACT,SAAS;QACP,IAAIA,CAAC,KAAK,CAAC,EAAE;YACX;QACF;QACAA,CAAC,GAAGA,CAAC,GAAG,CAAC;IACX;IACA,OAAOA,CAAC;AACV,CAAC","names":["i"],"ignoreList":[],"sources":["control-flow/for-endless.test.tsx"]}',
  dependencies: [],
  params: [],
  kind: "function",
  scope: "module",
};
const $module1 = {
  id: "3ngqo6c7ftbuv:18:38",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAiByCA,QAAA,IAAAA,QAAA,EAAW,EAAE","names":["$splice0"],"ignoreList":[],"sources":["control-flow/for-endless.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
// `for (;;)` has no condition, so `break` is the only way out.
const forEndless = cs.create($module0, []);
it("forEndless", async (t) => {
  await snapshotCase(t, "forEndless", cs.create($module1, [forEndless]));
});
