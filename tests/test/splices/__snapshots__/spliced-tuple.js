import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "9et5d7hn9a2z:7:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => 4;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAMwB,OAAC","names":[],"ignoreList":[],"sources":["splices/spliced-tuple.test.tsx"]}',
  dependencies: [],
  params: [],
  kind: "expression",
  scope: "module",
};
const $module1 = {
  id: "9et5d7hn9a2z:13:4",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => (() => {\n    const [x, z] = $splice0();\n    return x + z;\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAYOA,QAAA,KAAC;IACF,MAAM,CAACC,CAAC,EAAEC,CAAC,CAAC,GAAoCF,QAAA,EAAS;IACzD,OAAOC,CAAC,GAAGC,CAAC;AACd,CAAC,GAAG","names":["$splice0","x","z"],"ignoreList":[],"sources":["splices/spliced-tuple.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
// A tuple crosses as a tuple, labels included, so a script can type it as the
// host did. A script member arrives as what it computes, in its position.
const position = [3, cs.create($module0, [])];
it("splicedTuple", async (t) => {
  await snapshotCase(t, "splicedTuple", cs.create($module1, [position]));
});
