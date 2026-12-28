import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "2j7oa8wxfults:5:22",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => () => {\n    const x = 0;\n    return $splice0(x);\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAIyBA,QAAA;IACvB,MAAMC,CAAC,GAAG,CAAC;IACX,OAAOD,QAAA,CAAAC,CAAA,CAAQ;AACjB,CAAC","names":["$splice0","x"],"ignoreList":[],"sources":["captures/nested-scripts.test.tsx"]}',
  params: [{ kind: "splice", bindings: ["x$2j7oa8wxfults$0"] }],
  dependencies: [],
  scope: "module",
};
const $module_2 = {
  id: "2j7oa8wxfults:7:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $capture0 => $capture0;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAMcA,SAAA,IAAAA,SAAC","names":["$capture0"],"ignoreList":[],"sources":["captures/nested-scripts.test.tsx"]}',
  params: [{ kind: "capture", key: "x$2j7oa8wxfults$0" }],
  dependencies: [],
  scope: "module",
};
const $module_3 = {
  id: "2j7oa8wxfults:11:41",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAU4CA,QAAA,IAAAA,QAAA,EAAc,EAAE","names":["$splice0"],"ignoreList":[],"sources":["captures/nested-scripts.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const nestedScripts = cs.create($module_1, [cs.create($module_2, [])]);
it("nestedScripts", async (t) => {
  await snapshotCase(t, "nestedScripts", cs.create($module_3, [nestedScripts]));
});
