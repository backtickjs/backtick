import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "k0l32cf4ywj8:9:4",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => (() => {\n    const x = 0;\n    return $splice0(x);\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAQOA,QAAA,KAAC;IACF,MAAMC,CAAC,GAAG,CAAC;IACX,OAAOD,QAAA,CAAAC,CAAA,CAAQ;AACjB,CAAC,GAAG","names":["$splice0","x"],"ignoreList":[],"sources":["captures/nested-scripts.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: ["x$k0l32cf4ywj8$0"] }],
  kind: "expression",
  scope: "function",
};
const $module1 = {
  id: "k0l32cf4ywj8:11:15",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $capture0 => $capture0;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAUkBA,SAAA,IAAAA,SAAC","names":["$capture0"],"ignoreList":[],"sources":["captures/nested-scripts.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "capture", key: "x$k0l32cf4ywj8$0" }],
  kind: "expression",
  scope: "function",
};
it("nestedScripts", async (t) => {
  await snapshotCase(
    t,
    "nestedScripts",
    cs.create($module0, [cs.create($module1, [])]),
  );
});
