import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "yrf5pxuea3ix:7:16",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => () => {\n    let total = 0;\n    for (let i = 0; i < 5; i = i + 1) {\n        total = total + i;\n    }\n    return total;\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAMmB;IACjB,IAAIA,KAAK,GAAG,CAAC;IACb,KAAK,IAAIC,CAAC,GAAG,CAAC,EAAEA,CAAC,GAAG,CAAC,EAAEA,CAAC,GAAGA,CAAC,GAAG,CAAC,EAAE;QAChCD,KAAK,GAAGA,KAAK,GAAGC,CAAC;IACnB;IACA,OAAOD,KAAK;AACd,CAAC","names":["total","i"],"ignoreList":[],"sources":["control-flow/for-loop.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "module",
};
const $module_2 = {
  id: "yrf5pxuea3ix:16:35",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAesCA,QAAA,IAAAA,QAAA,EAAQ,EAAE","names":["$splice0"],"ignoreList":[],"sources":["control-flow/for-loop.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
// `i++` is not an operator in a client script, so the update is an
// assignment.
const forLoop = cs.create($module_1, []);
it("forLoop", async (t) => {
  await snapshotCase(t, "forLoop", cs.create($module_2, [forLoop]));
});
