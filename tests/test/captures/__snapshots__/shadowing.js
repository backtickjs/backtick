import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "rg5bjhl0uf16:7:9",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1) => (() => {\n    let total = 0;\n    total = total + $splice0();\n    total = total + $splice1();\n    return total;\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAMY,CAAAA,QAAA,EAAAC,QAAA,MAAC;IACT,IAAIC,KAAK,GAAG,CAAC;IACbA,KAAK,GAAGA,KAAK,GAAGF,QAAA,EAAI;IACpBE,KAAK,GAAGA,KAAK,GAAGD,QAAA,EAAI;IACpB,OAAOC,KAAK;AACd,CAAC,GAAG","names":["$splice0","$splice1","total"],"ignoreList":[],"sources":["captures/shadowing.test.tsx"]}',
  dependencies: [],
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  kind: "expression",
  scope: "function",
};
const $module1 = {
  id: "rg5bjhl0uf16:19:4",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => (() => {\n    const total = 1;\n    return $splice0(total);\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAkBOA,QAAA,KAAC;IACF,MAAMC,KAAK,GAAG,CAAC;IACf,OAAOD,QAAA,CAAAC,KAAA,CAA8B;AACvC,CAAC,GAAG","names":["$splice0","total"],"ignoreList":[],"sources":["captures/shadowing.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: ["total$rg5bjhl0uf16$1"] }],
  kind: "expression",
  scope: "function",
};
const $module2 = {
  id: "rg5bjhl0uf16:21:27",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $capture0 => $capture0;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAoB8BA,SAAA,IAAAA,SAAK","names":["$capture0"],"ignoreList":[],"sources":["captures/shadowing.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "capture", key: "total$rg5bjhl0uf16$1" }],
  kind: "expression",
  scope: "function",
};
function addOwnTotal(lhs, rhs) {
  return cs.create($module0, [lhs, rhs]);
}
it("shadowing", async (t) => {
  await snapshotCase(
    t,
    "shadowing",
    cs.create($module1, [addOwnTotal(cs.create($module2, []), 100)]),
  );
});
