import { it } from "node:test";
import { prelude } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "2pb4lydzsfjoq:5:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createSignal: require("solid-js").createSignal\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAImB;IACRA,YAAA,EAAAC,OAAA,aAAAD;CAAA","names":["createSignal","require"],"ignoreList":[],"sources":["expressions/typeof.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "2pb4lydzsfjoq:11:20",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { createSignal } = $prelude0();\n    return () => {\n        const count = createSignal(0);\n        return [typeof undefined, typeof null, typeof true, typeof 1, typeof "a", typeof [1], typeof {\n                a: 1\n            }, typeof (n => n), typeof Math.floor, typeof count];\n    };\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAUuBA,SAAA;;WAAA;QACrB,MAAMC,KAAK,GAAGC,YAAY,CAAC,CAAC,CAAC;QAC7B,OAAO,CACL,OAAOC,SAAS,EAChB,OAAO,IAAI,EACX,OAAO,IAAI,EACX,OAAO,CAAC,EACR,OAAO,GAAG,EACV,OAAO,CAAC,CAAC,CAAC,EACV,OAAO;gBAAEC,CAAC,EAAE;aAAG,EACf,QAASC,CAAS,IAAKA,CAAC,CAAC,EACzB,OAAOC,IAAI,CAACC,KAAK,EACjB,OAAON,KAAK,CACb;IACH,CAAC;CAAA","names":["$prelude0","count","createSignal","undefined","a","n","Math","floor"],"ignoreList":[],"sources":["expressions/typeof.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "module",
};
const $module_3 = {
  id: "2pb4lydzsfjoq:28:39",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA2B0CA,QAAA,IAAAA,QAAA,EAAY,EAAE","names":["$splice0"],"ignoreList":[],"sources":["expressions/typeof.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_4 = {
  id: "2pb4lydzsfjoq:32:22",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => () => {\n    const measure = v => typeof v === "string" ? v.length : v * 2;\n    return [measure("abc"), measure(4)];\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA+ByB;IACvB,MAAMA,OAAO,GAAIC,CAAkB,IACjC,OAAOA,CAAC,KAAK,QAAQ,GAAGA,CAAC,CAACC,MAAM,GAAGD,CAAC,GAAG,CAAC;IAC1C,OAAO,CAACD,OAAO,CAAC,KAAK,CAAC,EAAEA,OAAO,CAAC,CAAC,CAAC,CAAC;AACrC,CAAC","names":["measure","v","length"],"ignoreList":[],"sources":["expressions/typeof.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "module",
};
const $module_5 = {
  id: "2pb4lydzsfjoq:39:41",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAsC4CA,QAAA,IAAAA,QAAA,EAAc,EAAE","names":["$splice0"],"ignoreList":[],"sources":["expressions/typeof.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const cs = prelude.cs;
// `typeof` answers JavaScript's names, since TypeScript narrows by them: every
// kind of value a script can hold, a host's own value among them.
const typeofTable = cs.create($module_2, [$prelude_1]);
it("typeofTable", async (t) => {
  await snapshotCase(t, "typeofTable", cs.create($module_3, [typeofTable]));
});
// And narrows: a string's length, or a number doubled.
const typeofNarrows = cs.create($module_4, []);
it("typeofNarrows", async (t) => {
  await snapshotCase(t, "typeofNarrows", cs.create($module_5, [typeofNarrows]));
});
