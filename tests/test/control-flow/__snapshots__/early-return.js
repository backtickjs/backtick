import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "34qiu3gavn4os:10:4",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => (() => {\n    let n = 0;\n    if (n === 0) {\n        return;\n    }\n    n = 1;\n    return n;\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBASO,OAAC;IACF,IAAIA,CAAC,GAAG,CAAC;IACT,IAAIA,CAAC,KAAK,CAAC,EAAE;QACX;IACF;IACAA,CAAC,GAAG,CAAC;IACL,OAAOA,CAAC;AACV,CAAC,GAAG","names":["n"],"ignoreList":[],"sources":["control-flow/early-return.test.tsx"]}',
  dependencies: [],
  params: [],
  kind: "expression",
  scope: "function",
};
// A bare `return` exits a script early, with `undefined`.
it("earlyReturn", async (t) => {
  await snapshotCase(t, "earlyReturn", cs.create($module0, []));
});
