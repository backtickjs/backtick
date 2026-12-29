import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "2gbdtzf5sjv8b",
  code: "(module, exports, require) => {\nexports.default = $splice0 => () => {\n    const base = 1;\n    return base + $splice0()();\n};\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBAMYA,QAAA;IACR,MAAMC,IAAI,GAAG,CAAC;IACd,OAAOA,IAAI,GAAGD,QAAA,EAAoB,EAAE;AACtC,CAAC","names":["$splice0","base"],"ignoreList":[],"sources":["captures/deep-shadowing.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_2 = {
  id: "p0qogdcshstw",
  code: "(module, exports, require) => {\nexports.default = $splice0 => () => {\n    const base = 2;\n    return base * $splice0();\n};\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBAaYA,QAAA;IACR,MAAMC,IAAI,GAAG,CAAC;IACd,OAAOA,IAAI,GAAGD,QAAA,EAAM;AACtB,CAAC","names":["$splice0","base"],"ignoreList":[],"sources":["captures/deep-shadowing.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_3 = {
  id: "n7cl2d7k63fu",
  code: "(module, exports, require) => {\nexports.default = $splice0 => () => {\n    const base = 10;\n    return $splice0(base)();\n};\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBAuByBA,QAAA;IACvB,MAAMC,IAAI,GAAG,EAAE;IACf,OAAOD,QAAA,CAAAC,IAAA,CAAsB,EAAE;AACjC,CAAC","names":["$splice0","base"],"ignoreList":[],"sources":["captures/deep-shadowing.test.tsx"]}',
  params: [{ kind: "splice", bindings: ["base$q5tbdy46kekw$2"] }],
  dependencies: [],
  scope: "module",
};
const $module_4 = {
  id: "pmev9o6w9tto",
  code: "(module, exports, require) => {\nexports.default = $capture0 => $capture0;\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBAyBwBA,SAAA,IAAAA,SAAI","names":["$capture0"],"ignoreList":[],"sources":["captures/deep-shadowing.test.tsx"]}',
  params: [{ kind: "capture", key: "base$q5tbdy46kekw$2" }],
  dependencies: [],
  scope: "module",
};
const $module_5 = {
  id: "t2qhxv3hbxyx",
  code: "(module, exports, require) => {\nexports.default = $splice0 => $splice0()();\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBA6B4CA,QAAA,IAAAA,QAAA,EAAc,EAAE","names":["$splice0"],"ignoreList":[],"sources":["captures/deep-shadowing.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
function outerBase(inner) {
  return cs.create($module_1, [middleBase(inner)]);
}
function middleBase(inner) {
  return cs.create($module_2, [inner]);
}
// `cs`base`` is written under the outer `base`, but is threaded through two
// host functions that each shadow `base` with their own binding. The captured
// value must reach the leaf untouched, so the threaded channel is renamed
// away from every `base` it passes through.
const deepShadowing = cs.create($module_3, [
  outerBase(cs.create($module_4, [])),
]);
it("deepShadowing", async (t) => {
  await snapshotCase(t, "deepShadowing", cs.create($module_5, [deepShadowing]));
});
