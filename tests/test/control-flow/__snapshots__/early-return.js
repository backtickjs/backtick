import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "1xfc3mvq7tq76:6:20",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => () => {\n    let n = 0;\n    if (n === 0) {\n        return;\n    }\n    n = 1;\n    return n;\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAKuB;IACrB,IAAIA,CAAC,GAAG,CAAC;IACT,IAAIA,CAAC,KAAK,CAAC,EAAE;QACX;IACF;IACAA,CAAC,GAAG,CAAC;IACL,OAAOA,CAAC;AACV,CAAC","names":["n"],"ignoreList":[],"sources":["control-flow/early-return.test.tsx"]}',
  dependencies: [],
  params: [],
  kind: "function",
  scope: "module",
};
const $module1 = {
  id: "1xfc3mvq7tq76:16:39",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAe0CA,QAAA,IAAAA,QAAA,EAAY,EAAE","names":["$splice0"],"ignoreList":[],"sources":["control-flow/early-return.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
// A bare `return` exits a script early, with `undefined`.
const earlyReturn = cs.create($module0, []);
it("earlyReturn", async (t) => {
  await snapshotCase(t, "earlyReturn", cs.create($module1, [earlyReturn]));
});
