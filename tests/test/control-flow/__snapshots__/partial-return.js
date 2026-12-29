import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "2swav79p3wj22",
  code: '(module, exports, require) => {\nexports.default = () => () => {\n    let n = 1;\n    if (n === 2) {\n        return "some";\n    }\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";kBAK+B;IAC7B,IAAIA,CAAC,GAAG,CAAC;IACT,IAAIA,CAAC,KAAK,CAAC,EAAE;QACX,OAAO,MAAM;IACf;AACF,CAAC","names":["n"],"ignoreList":[],"sources":["control-flow/partial-return.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "module",
};
const $module_2 = {
  id: "231jywvrs5ln",
  code: "(module, exports, require) => {\nexports.default = $splice0 => $splice0()();\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBAakDA,QAAA,IAAAA,QAAA,EAAoB,EAAE","names":["$splice0"],"ignoreList":[],"sources":["control-flow/partial-return.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_3 = {
  id: "favollbvflae",
  code: '(module, exports, require) => {\nexports.default = () => () => {\n    const pick = b => {\n        if (b) {\n            return "taken";\n        }\n    };\n    return [pick(true), pick(false)];\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";kBAgB8B;IAC5B,MAAMA,IAAI,GAAIC,CAAU;QACtB,IAAIA,CAAC,EAAE;YACL,OAAO,OAAO;QAChB;IACF,CAAC;IACD,OAAO,CAACD,IAAI,CAAC,IAAI,CAAC,EAAEA,IAAI,CAAC,KAAK,CAAC,CAAC;AAClC,CAAC","names":["pick","b"],"ignoreList":[],"sources":["control-flow/partial-return.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "module",
};
const $module_4 = {
  id: "yktvaqs3h2hy",
  code: "(module, exports, require) => {\nexports.default = $splice0 => $splice0()();\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBA0BiDA,QAAA,IAAAA,QAAA,EAAmB,EAAE","names":["$splice0"],"ignoreList":[],"sources":["control-flow/partial-return.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
// A value body that falls off the end completes with `undefined`.
const partialReturnScript = cs.create($module_1, []);
it("partialReturnScript", async (t) => {
  await snapshotCase(
    t,
    "partialReturnScript",
    cs.create($module_2, [partialReturnScript]),
  );
});
const partialReturnArrow = cs.create($module_3, []);
it("partialReturnArrow", async (t) => {
  await snapshotCase(
    t,
    "partialReturnArrow",
    cs.create($module_4, [partialReturnArrow]),
  );
});
