import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "2t8mummjuwge9:7:23",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => () => {\n    let i = 0;\n    let seen = "";\n    for (; i < 3;) {\n        seen = seen + i;\n        i = i + 1;\n    }\n    return seen;\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAM0B;IACxB,IAAIA,CAAC,GAAG,CAAC;IACT,IAAIC,IAAI,GAAG,EAAE;IACb,OAAOD,CAAC,GAAG,CAAC,GAAI;QACdC,IAAI,GAAGA,IAAI,GAAGD,CAAC;QACfA,CAAC,GAAGA,CAAC,GAAG,CAAC;IACX;IACA,OAAOC,IAAI;AACb,CAAC","names":["i","seen"],"ignoreList":[],"sources":["control-flow/for-header-parts.test.tsx"]}',
  dependencies: [],
  params: [],
  kind: "function",
  scope: "module",
};
const $module1 = {
  id: "2t8mummjuwge9:18:42",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAiB6CA,QAAA,IAAAA,QAAA,EAAe,EAAE","names":["$splice0"],"ignoreList":[],"sources":["control-flow/for-header-parts.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
// Every part of the header is optional: this one declares nothing and updates
// nothing, leaving both to the block around it and the body.
const forHeaderParts = cs.create($module0, []);
it("forHeaderParts", async (t) => {
  await snapshotCase(
    t,
    "forHeaderParts",
    cs.create($module1, [forHeaderParts]),
  );
});
