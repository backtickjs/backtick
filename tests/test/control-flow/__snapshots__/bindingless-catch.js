import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "11hcehzfyknfc:7:25",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => () => {\n    try {\n        throw "boom";\n    }\n    catch {\n        return "caught";\n    }\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAM4B;IAC1B,IAAI;QACF,MAAM,MAAM;IACd,CAAC;IAAC,MAAM;QACN,OAAO,QAAQ;IACjB;AACF,CAAC","names":[],"ignoreList":[],"sources":["control-flow/bindingless-catch.test.tsx"]}',
  dependencies: [],
  params: [],
  kind: "function",
  scope: "module",
};
const $module1 = {
  id: "11hcehzfyknfc:16:44",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAe+CA,QAAA,IAAAA,QAAA,EAAiB,EAAE","names":["$splice0"],"ignoreList":[],"sources":["control-flow/bindingless-catch.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
// A `catch` without a binding: the try node's `param` is null and the
// handler runs with no new binding in scope.
const bindinglessCatch = cs.create($module0, []);
it("bindinglessCatch", async (t) => {
  await snapshotCase(
    t,
    "bindinglessCatch",
    cs.create($module1, [bindinglessCatch]),
  );
});
