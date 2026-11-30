import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "1670fkibq9f0n:8:15",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => () => {\n    const front = [1, 2];\n    const back = [3];\n    const none = [];\n    const all = [0, ...front, ...none, ...back, 4];\n    const twice = [...all, ...all];\n    return all.join(",") + "|" + twice.length;\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAOkB;IAChB,MAAMA,KAAK,GAAG,CAAC,CAAC,EAAE,CAAC,CAAC;IACpB,MAAMC,IAAI,GAAG,CAAC,CAAC,CAAC;IAChB,MAAMC,IAAI,GAAa,EAAE;IACzB,MAAMC,GAAG,GAAG,CAAC,CAAC,EAAE,GAAGH,KAAK,EAAE,GAAGE,IAAI,EAAE,GAAGD,IAAI,EAAE,CAAC,CAAC;IAC9C,MAAMG,KAAK,GAAG,CAAC,GAAGD,GAAG,EAAE,GAAGA,GAAG,CAAC;IAC9B,OAAOA,GAAG,CAACE,IAAI,CAAC,GAAG,CAAC,GAAG,GAAG,GAAGD,KAAK,CAACE,MAAM;AAC3C,CAAC","names":["front","back","none","all","twice","join","length"],"ignoreList":[],"sources":["expressions/spread.test.tsx"]}',
  dependencies: [],
  params: [],
  kind: "function",
  scope: "module",
};
const $module1 = {
  id: "1670fkibq9f0n:18:34",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAiBqCA,QAAA,IAAAA,QAAA,EAAO,EAAE","names":["$splice0"],"ignoreList":[],"sources":["expressions/spread.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
// `...xs` where an element goes: it has no value of its own, it contributes
// however many the array it spreads has. An empty one contributes nothing, a
// list may hold several, and what it spreads is an ordinary expression.
const spread = cs.create($module0, []);
it("spread", async (t) => {
  await snapshotCase(t, "spread", cs.create($module1, [spread]));
});
