import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "fhw8oinr7izw:5:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAIiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["expressions/typeof.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "fhw8oinr7izw:9:20",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => () => {\n    const count = $splice0().createSignal(0);\n    return [typeof undefined, typeof null, typeof true, typeof 1, typeof "a", typeof [1], typeof {\n            a: 1\n        }, typeof (n => n), typeof Math.floor, typeof count];\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAQuBA,QAAA;IACrB,MAAMC,KAAK,GAAGD,QAAA,EAAM,CAACE,YAAY,CAAC,CAAC,CAAC;IACpC,OAAO,CACL,OAAOC,SAAS,EAChB,OAAO,IAAI,EACX,OAAO,IAAI,EACX,OAAO,CAAC,EACR,OAAO,GAAG,EACV,OAAO,CAAC,CAAC,CAAC,EACV,OAAO;YAAEC,CAAC,EAAE;SAAG,EACf,QAASC,CAAS,IAAKA,CAAC,CAAC,EACzB,OAAOC,IAAI,CAACC,KAAK,EACjB,OAAON,KAAK,CACb;AACH,CAAC","names":["$splice0","count","createSignal","undefined","a","n","Math","floor"],"ignoreList":[],"sources":["expressions/typeof.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "module",
};
const $module_3 = {
  id: "fhw8oinr7izw:26:39",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAyB0CA,QAAA,IAAAA,QAAA,EAAY,EAAE","names":["$splice0"],"ignoreList":[],"sources":["expressions/typeof.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_4 = {
  id: "fhw8oinr7izw:30:22",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => () => {\n    const measure = v => typeof v === "string" ? v.length : v * 2;\n    return [measure("abc"), measure(4)];\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA6ByB;IACvB,MAAMA,OAAO,GAAIC,CAAkB,IACjC,OAAOA,CAAC,KAAK,QAAQ,GAAGA,CAAC,CAACC,MAAM,GAAGD,CAAC,GAAG,CAAC;IAC1C,OAAO,CAACD,OAAO,CAAC,KAAK,CAAC,EAAEA,OAAO,CAAC,CAAC,CAAC,CAAC;AACrC,CAAC","names":["measure","v","length"],"ignoreList":[],"sources":["expressions/typeof.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "module",
};
const $module_5 = {
  id: "fhw8oinr7izw:37:41",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAoC4CA,QAAA,IAAAA,QAAA,EAAc,EAAE","names":["$splice0"],"ignoreList":[],"sources":["expressions/typeof.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const Solid = cs.create($module_1, []);
// `typeof` answers JavaScript's names, since TypeScript narrows by them: every
// kind of value a script can hold, a host's own value among them.
const typeofTable = cs.create($module_2, [Solid]);
it("typeofTable", async (t) => {
  await snapshotCase(t, "typeofTable", cs.create($module_3, [typeofTable]));
});
// And narrows: a string's length, or a number doubled.
const typeofNarrows = cs.create($module_4, []);
it("typeofNarrows", async (t) => {
  await snapshotCase(t, "typeofNarrows", cs.create($module_5, [typeofNarrows]));
});
