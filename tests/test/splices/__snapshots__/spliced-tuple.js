import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "3563fmxj2f50t:7:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => 4;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAMwB,OAAC","names":[],"ignoreList":[],"sources":["splices/spliced-tuple.test.tsx"]}',
  dependencies: [],
  params: [],
  kind: "expression",
  scope: "module",
};
const $module1 = {
  id: "3563fmxj2f50t:9:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => () => {\n    const [x, z] = $splice0();\n    return x + z;\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAQwBA,QAAA;IACtB,MAAM,CAACC,CAAC,EAAEC,CAAC,CAAC,GAAoCF,QAAA,EAAS;IACzD,OAAOC,CAAC,GAAGC,CAAC;AACd,CAAC","names":["$splice0","x","z"],"ignoreList":[],"sources":["splices/spliced-tuple.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "function",
  scope: "module",
};
const $module2 = {
  id: "3563fmxj2f50t:15:40",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAc2CA,QAAA,IAAAA,QAAA,EAAa,EAAE","names":["$splice0"],"ignoreList":[],"sources":["splices/spliced-tuple.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
// A tuple crosses as a tuple, labels included, so a script can type it as the
// host did. A script member arrives as what it computes, in its position.
const position = [3, cs.create($module0, [])];
const splicedTuple = cs.create($module1, [position]);
it("splicedTuple", async (t) => {
  await snapshotCase(t, "splicedTuple", cs.create($module2, [splicedTuple]));
});
