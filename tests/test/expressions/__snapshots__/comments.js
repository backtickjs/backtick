import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "3cekxdc91mm4n:7:17",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => () => {\n    const count = 1;\n    if (count === 1) {\n        return "one";\n    }\n    return "many";\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAMoB;IAElB,MAAMA,KAAK,GAAG,CAAC;IAEf,IAAIA,KAAK,KAAK,CAAC,EAAE;QAEf,OAAO,KAAK;IACd;IAIA,OAAO,MAAM;AACf,CAAC","names":["count"],"ignoreList":[],"sources":["expressions/comments.test.tsx"]}',
  dependencies: [],
  params: [],
  kind: "function",
  scope: "module",
};
const $module1 = {
  id: "3cekxdc91mm4n:22:36",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAqBuCA,QAAA,IAAAA,QAAA,EAAS,EAAE","names":["$splice0"],"ignoreList":[],"sources":["expressions/comments.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
// Comments in a client script are trivia: they survive formatting but are
// dropped from the virtual code and the bundle.
const comments = cs.create($module0, []);
it("comments", async (t) => {
  await snapshotCase(t, "comments", cs.create($module1, [comments]));
});
