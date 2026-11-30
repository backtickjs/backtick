import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "7n5gekp1njsb:11:4",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => (() => {\n    const count = 1;\n    if (count === 1) {\n        return "one";\n    }\n    return "many";\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAUO,OAAC;IAEF,MAAMA,KAAK,GAAG,CAAC;IAEf,IAAIA,KAAK,KAAK,CAAC,EAAE;QAEf,OAAO,KAAK;IACd;IAIA,OAAO,MAAM;AACf,CAAC,GAAG","names":["count"],"ignoreList":[],"sources":["expressions/comments.test.tsx"]}',
  dependencies: [],
  params: [],
  kind: "expression",
  scope: "function",
};
// Comments in a client script are trivia: they survive formatting but are
// dropped from the virtual code and the bundle.
it("comments", async (t) => {
  await snapshotCase(t, "comments", cs.create($module0, []));
});
