import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "2sklwgjhmhkr5:6:28",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => () => {\n    let n = 1;\n    if (n === 2) {\n        return "some";\n    }\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAK+B;IAC7B,IAAIA,CAAC,GAAG,CAAC;IACT,IAAIA,CAAC,KAAK,CAAC,EAAE;QACX,OAAO,MAAM;IACf;AACF,CAAC","names":["n"],"ignoreList":[],"sources":["control-flow/partial-return.test.tsx"]}',
  dependencies: [],
  params: [],
  kind: "function",
  scope: "module",
};
const $module1 = {
  id: "2sklwgjhmhkr5:14:47",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAakDA,QAAA,IAAAA,QAAA,EAAoB,EAAE","names":["$splice0"],"ignoreList":[],"sources":["control-flow/partial-return.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
const $module2 = {
  id: "2sklwgjhmhkr5:17:27",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => () => {\n    const pick = b => {\n        if (b) {\n            return "taken";\n        }\n    };\n    return [pick(true), pick(false)];\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAgB8B;IAC5B,MAAMA,IAAI,GAAIC,CAAU;QACtB,IAAIA,CAAC,EAAE;YACL,OAAO,OAAO;QAChB;IACF,CAAC;IACD,OAAO,CAACD,IAAI,CAAC,IAAI,CAAC,EAAEA,IAAI,CAAC,KAAK,CAAC,CAAC;AAClC,CAAC","names":["pick","b"],"ignoreList":[],"sources":["control-flow/partial-return.test.tsx"]}',
  dependencies: [],
  params: [],
  kind: "function",
  scope: "module",
};
const $module3 = {
  id: "2sklwgjhmhkr5:27:46",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA0BiDA,QAAA,IAAAA,QAAA,EAAmB,EAAE","names":["$splice0"],"ignoreList":[],"sources":["control-flow/partial-return.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
// A value body that falls off the end completes with `undefined`.
const partialReturnScript = cs.create($module0, []);
it("partialReturnScript", async (t) => {
  await snapshotCase(
    t,
    "partialReturnScript",
    cs.create($module1, [partialReturnScript]),
  );
});
const partialReturnArrow = cs.create($module2, []);
it("partialReturnArrow", async (t) => {
  await snapshotCase(
    t,
    "partialReturnArrow",
    cs.create($module3, [partialReturnArrow]),
  );
});
