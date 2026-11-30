import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "29zekw6yzrian:9:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => () => {\n    const names = ["zero", "one"];\n    return names[9];\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAQwB;IACtB,MAAMA,KAAK,GAAG,CAAC,MAAM,EAAE,KAAK,CAAC;IAC7B,OAAOA,KAAK,CAAC,CAAC,CAAC;AACjB,CAAC","names":["names"],"ignoreList":[],"sources":["objects/index-past-end.test.tsx"]}',
  dependencies: [],
  params: [],
  kind: "function",
  scope: "module",
};
const $module1 = {
  id: "29zekw6yzrian:15:40",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAc2CA,QAAA,IAAAA,QAAA,EAAa,EAAE","names":["$splice0"],"ignoreList":[],"sources":["objects/index-past-end.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
// Where the two rules part company, pinned so a client implementer can see
// it: `names[9]` types as `string`, because TypeScript's indexed access says
// the element type, and reads as `undefined`, because the runtime read is total.
// Nothing faults; the type simply doesn't mention the floor under it.
const indexPastEnd = cs.create($module0, []);
it("indexPastEnd", async (t) => {
  await snapshotCase(t, "indexPastEnd", cs.create($module1, [indexPastEnd]));
});
