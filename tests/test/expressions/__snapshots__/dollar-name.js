import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "3us55tag0b5zm:10:9",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0() + 2;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBASYA,QAAA,IAAAA,QAAA,EAAI,GAAG,CAAC","names":["$splice0"],"ignoreList":[],"sources":["expressions/dollar-name.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
const $module1 = {
  id: "3us55tag0b5zm:13:19",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => () => {\n    const foo$ = 1;\n    return $splice0(foo$);\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAYsBA,QAAA;IACpB,MAAMC,IAAI,GAAG,CAAC;IACd,OAAOD,QAAA,CAAAC,IAAA,CAAgB;AACzB,CAAC","names":["$splice0","foo$"],"ignoreList":[],"sources":["expressions/dollar-name.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: ["foo$$3us55tag0b5zm$0"] }],
  kind: "function",
  scope: "module",
};
const $module2 = {
  id: "3us55tag0b5zm:15:15",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $capture0 => $capture0;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAckBA,SAAA,IAAAA,SAAI","names":["$capture0"],"ignoreList":[],"sources":["expressions/dollar-name.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "capture", key: "foo$$3us55tag0b5zm$0" }],
  kind: "expression",
  scope: "module",
};
const $module3 = {
  id: "3us55tag0b5zm:19:38",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAkByCA,QAAA,IAAAA,QAAA,EAAW,EAAE","names":["$splice0"],"ignoreList":[],"sources":["expressions/dollar-name.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
// A `$` inside a name is ordinary JavaScript — only the leading sigil is
// reserved for splices — so a `$`-bearing binding survives mangling, its
// `<name>$<fileHash>$<n>` binding key still parses from the right, and the
// threaded capture's display name recovers `foo$` intact.
function add(lhs) {
  return cs.create($module0, [lhs]);
}
const dollarName = cs.create($module1, [add(cs.create($module2, []))]);
it("dollarName", async (t) => {
  await snapshotCase(t, "dollarName", cs.create($module3, [dollarName]));
});
