import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "elbs0zat71p7:9:29",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => () => {\n    const apply = f => f() + 1;\n    return apply($splice0());\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAQgCA,QAAA;IAC9B,MAAMC,KAAK,GAAIC,CAAe,IAAKA,CAAC,EAAE,GAAG,CAAC;IAC1C,OAAOD,KAAK,CAACD,QAAA,EAAc,CAAC;AAC9B,CAAC","names":["$splice0","apply","f"],"ignoreList":[],"sources":["splices/spliced-function-param.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "function",
  scope: "module",
};
const $module1 = {
  id: "elbs0zat71p7:11:17",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => () => 2;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAUoB,YAAM,CAAC","names":[],"ignoreList":[],"sources":["splices/spliced-function-param.test.tsx"]}',
  dependencies: [],
  params: [],
  kind: "function",
  scope: "module",
};
const $module2 = {
  id: "elbs0zat71p7:15:48",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAcmDA,QAAA,IAAAA,QAAA,EAAqB,EAAE","names":["$splice0"],"ignoreList":[],"sources":["splices/spliced-function-param.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
// A function is never spliceable — it can't cross the host/client boundary
// as data — but an annotation can still name a function type: the parameter
// receives a client-born function (here, a spliced script), already client
// currency, and passes through the annotation untouched.
const splicedFunctionParam = cs.create($module0, [cs.create($module1, [])]);
it("splicedFunctionParam", async (t) => {
  await snapshotCase(
    t,
    "splicedFunctionParam",
    cs.create($module2, [splicedFunctionParam]),
  );
});
