import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "3kjzjph04pmsi:5:18",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => () => {\n    let i = 0;\n    let total = 0;\n    while (i < 5) {\n        total = total + i;\n        if (i === 3) {\n            return total;\n        }\n        i = i + 1;\n    }\n    return total;\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAIqB;IACnB,IAAIA,CAAC,GAAG,CAAC;IACT,IAAIC,KAAK,GAAG,CAAC;IACb,OAAOD,CAAC,GAAG,CAAC,EAAE;QACZC,KAAK,GAAGA,KAAK,GAAGD,CAAC;QACjB,IAAIA,CAAC,KAAK,CAAC,EAAE;YACX,OAAOC,KAAK;QACd;QACAD,CAAC,GAAGA,CAAC,GAAG,CAAC;IACX;IACA,OAAOC,KAAK;AACd,CAAC","names":["i","total"],"ignoreList":[],"sources":["control-flow/while-loop.test.tsx"]}',
  dependencies: [],
  params: [],
  kind: "function",
  scope: "module",
};
const $module1 = {
  id: "3kjzjph04pmsi:19:37",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAkBwCA,QAAA,IAAAA,QAAA,EAAU,EAAE","names":["$splice0"],"ignoreList":[],"sources":["control-flow/while-loop.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
const whileLoop = cs.create($module0, []);
it("whileLoop", async (t) => {
  await snapshotCase(t, "whileLoop", cs.create($module1, [whileLoop]));
});
