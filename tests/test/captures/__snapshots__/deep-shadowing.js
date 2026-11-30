import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "3jf390s3ov96:7:9",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => (() => {\n    const base = 1;\n    return base + $splice0();\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAMYA,QAAA,KAAC;IACT,MAAMC,IAAI,GAAG,CAAC;IACd,OAAOA,IAAI,GAAGD,QAAA,EAAoB;AACpC,CAAC,GAAG","names":["$splice0","base"],"ignoreList":[],"sources":["captures/deep-shadowing.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
const $module1 = {
  id: "3jf390s3ov96:14:9",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => (() => {\n    const base = 2;\n    return base * $splice0();\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAaYA,QAAA,KAAC;IACT,MAAMC,IAAI,GAAG,CAAC;IACd,OAAOA,IAAI,GAAGD,QAAA,EAAM;AACtB,CAAC,GAAG","names":["$splice0","base"],"ignoreList":[],"sources":["captures/deep-shadowing.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
const $module2 = {
  id: "3jf390s3ov96:28:4",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => (() => {\n    const base = 10;\n    return $splice0(base);\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA2BOA,QAAA,KAAC;IACF,MAAMC,IAAI,GAAG,EAAE;IACf,OAAOD,QAAA,CAAAC,IAAA,CAAsB;AAC/B,CAAC,GAAG","names":["$splice0","base"],"ignoreList":[],"sources":["captures/deep-shadowing.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: ["base$3jf390s3ov96$2"] }],
  kind: "expression",
  scope: "function",
};
const $module3 = {
  id: "3jf390s3ov96:30:25",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $capture0 => $capture0;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA6B4BA,SAAA,IAAAA,SAAI","names":["$capture0"],"ignoreList":[],"sources":["captures/deep-shadowing.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "capture", key: "base$3jf390s3ov96$2" }],
  kind: "expression",
  scope: "function",
};
function outerBase(inner) {
  return cs.create($module0, [middleBase(inner)]);
}
function middleBase(inner) {
  return cs.create($module1, [inner]);
}
// `cs`base`` is written under the outer `base`, but is threaded through two
// host functions that each shadow `base` with their own binding. The captured
// value must reach the leaf untouched, so the threaded channel is renamed
// away from every `base` it passes through.
it("deepShadowing", async (t) => {
  await snapshotCase(
    t,
    "deepShadowing",
    cs.create($module2, [outerBase(cs.create($module3, []))]),
  );
});
