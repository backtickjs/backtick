import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "1p97bws7kj047",
  code: "(module, exports, require) => {\nexports.default = ($splice0, $splice1) => () => {\n    let total = 0;\n    total = total + $splice0();\n    total = total + $splice1();\n    return total;\n};\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBAMY,CAAAA,QAAA,EAAAC,QAAA;IACR,IAAIC,KAAK,GAAG,CAAC;IACbA,KAAK,GAAGA,KAAK,GAAGF,QAAA,EAAI;IACpBE,KAAK,GAAGA,KAAK,GAAGD,QAAA,EAAI;IACpB,OAAOC,KAAK;AACd,CAAC","names":["$splice0","$splice1","total"],"ignoreList":[],"sources":["captures/shadowing.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
const $module_2 = {
  id: "2phm0o6h81up6",
  code: "(module, exports, require) => {\nexports.default = $splice0 => () => {\n    const total = 1;\n    return $splice0(total)();\n};\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBAcqBA,QAAA;IACnB,MAAMC,KAAK,GAAG,CAAC;IACf,OAAOD,QAAA,CAAAC,KAAA,CAA8B,EAAE;AACzC,CAAC","names":["$splice0","total"],"ignoreList":[],"sources":["captures/shadowing.test.tsx"]}',
  params: [{ kind: "splice", bindings: ["total$2au6rwj8gdhb0$1"] }],
  dependencies: [],
  scope: "module",
};
const $module_3 = {
  id: "3koac0uuhqqvx",
  code: "(module, exports, require) => {\nexports.default = $capture0 => $capture0;\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBAgB0BA,SAAA,IAAAA,SAAK","names":["$capture0"],"ignoreList":[],"sources":["captures/shadowing.test.tsx"]}',
  params: [{ kind: "capture", key: "total$2au6rwj8gdhb0$1" }],
  dependencies: [],
  scope: "module",
};
const $module_4 = {
  id: "25825npbifot5",
  code: "(module, exports, require) => {\nexports.default = $splice0 => $splice0()();\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBAoBwCA,QAAA,IAAAA,QAAA,EAAU,EAAE","names":["$splice0"],"ignoreList":[],"sources":["captures/shadowing.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
function addOwnTotal(lhs, rhs) {
  return cs.create($module_1, [lhs, rhs]);
}
const shadowing = cs.create($module_2, [
  addOwnTotal(cs.create($module_3, []), 100),
]);
it("shadowing", async (t) => {
  await snapshotCase(t, "shadowing", cs.create($module_4, [shadowing]));
});
