import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "deg5wgtymxct:5:19",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => () => {\n    const greeting = "Hello";\n    return greeting.concat(", ", "World").toUpperCase();\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAIsB;IACpB,MAAMA,QAAQ,GAAG,OAAO;IACxB,OAAOA,QAAQ,CAACC,MAAM,CAAC,IAAI,EAAE,OAAO,CAAC,CAACC,WAAW,EAAE;AACrD,CAAC","names":["greeting","concat","toUpperCase"],"ignoreList":[],"sources":["expressions/method-call.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "module",
};
const $module_2 = {
  id: "deg5wgtymxct:11:38",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAUyCA,QAAA,IAAAA,QAAA,EAAW,EAAE","names":["$splice0"],"ignoreList":[],"sources":["expressions/method-call.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const methodCall = cs.create($module_1, []);
it("methodCall", async (t) => {
  await snapshotCase(t, "methodCall", cs.create($module_2, [methodCall]));
});
