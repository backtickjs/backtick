import { jsx as _jsx } from "@backtickjs/jsx-solid/jsx-runtime";
import assert from "node:assert/strict";
import { it } from "node:test";
import { prelude } from "@backtickjs/core";
import { bundle } from "../evaluate.ts";
const $module_1 = {
  id: "un101xyltvx6:6:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    For: require("solid-js").For,\n    createSignal: require("solid-js").createSignal\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAKmB;IACRA,GAAA,EAAAC,OAAA,aAAAD,GAAA;IAAKE,YAAA,EAAAD,OAAA,aAAAC;CAAA","names":["For","require","createSignal"],"ignoreList":[],"sources":["bundler/repeatable.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "un101xyltvx6:15:16",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => n => n * 2;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAcmB,MAACA,CAAS,IAAKA,CAAC,GAAG,CAAC","names":["n"],"ignoreList":[],"sources":["bundler/repeatable.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "module",
};
const $module_3 = {
  id: "un101xyltvx6:16:13",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => n => m => n + m;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAegB,MAACA,CAAS,IAAMC,CAAS,IAAKD,CAAC,GAAGC,CAAC","names":["n","m"],"ignoreList":[],"sources":["bundler/repeatable.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "module",
};
const $module_4 = {
  id: "un101xyltvx6:19:9",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<h2>`);\nexports.default = $splice0 => (() => {\n    var _el$ = _tmpl$();\n    (0, web_2.insert)(_el$, () => $splice0().title);\n    return _el$;\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBAkBYA,QAAA;IAAA,IAAAC,IAAA,GAAAC,MAAA;IAAAC,gBAAA,EAAAF,IAAA,QAAKD,QAAA,EAAM,CAACI,KAAK;IAAA,OAAAH,IAAA;AAAA,IAAM","names":["$splice0","_el$","_tmpl$","_$insert","title"],"ignoreList":[],"sources":["bundler/repeatable.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_5 = {
  id: "un101xyltvx6:22:15",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => "shared";\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAqBkB,cAAQ","names":[],"ignoreList":[],"sources":["bundler/repeatable.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "module",
};
const $module_6 = {
  id: "un101xyltvx6:24:19",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<section><p></p><p></p><p></p><p></p><ul>`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<li>`);\nexports.default = ($prelude0, $splice1, $splice2, $splice3, $splice4, $splice5, $splice6) => {\n    const { createSignal, For } = $prelude0();\n    return () => {\n        const [count, setCount] = createSignal(1);\n        const rows = [1, 2, 3];\n        const total = count() + $splice1(rows);\n        return (() => {\n            var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling, _el$4 = _el$3.nextSibling, _el$5 = _el$4.nextSibling, _el$6 = _el$5.nextSibling;\n            (0, web_3.insert)(_el$, () => $splice2(rows), _el$2);\n            (0, web_3.insert)(_el$, () => $splice3(rows), _el$2);\n            (0, web_3.insert)(_el$2, () => $splice4(rows)(count()));\n            (0, web_3.insert)(_el$3, () => $splice5(rows)(1)(2));\n            (0, web_3.insert)(_el$4, () => $splice6(rows));\n            (0, web_3.insert)(_el$5, total);\n            (0, web_3.insert)(_el$6, (0, web_2.createComponent)(For, {\n                each: rows,\n                children: row => (() => {\n                    var _el$7 = _tmpl$2();\n                    (0, web_3.insert)(_el$7, () => row + count());\n                    return _el$7;\n                })()\n            }));\n            return _el$;\n        })();\n    };\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAuBsB,CAAAA,SAAA,EAAAC,QAAA,EAAAC,QAAA,EAAAC,QAAA,EAAAC,QAAA,EAAAC,QAAA,EAAAC,QAAA;;WAAA;QACpB,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGC,YAAY,CAAC,CAAC,CAAC;QACzC,MAAMC,IAAI,GAAG,CAAC,CAAC,EAAE,CAAC,EAAE,CAAC,CAAC;QACtB,MAAMC,KAAK,GAAGJ,KAAK,EAAE,GAAGN,QAAA,CAAAS,IAAA,CAAkB;QAC1C;YAAA,IAAAE,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAC,WAAA,EAAAE,KAAA,GAAAD,KAAA,CAAAD,WAAA,EAAAG,KAAA,GAAAD,KAAA,CAAAF,WAAA;YAAAI,gBAAA,EAAAT,IAAA,QAEKV,QAAA,CAAAQ,IAAA,CAA6B,EAAAI,KAAA;YAAAO,gBAAA,EAAAT,IAAA,QAC7BT,QAAA,CAAAO,IAAA,CAA4B,EAAAI,KAAA;YAAAO,gBAAA,EAAAP,KAAA,QACzBV,QAAA,CAAAM,IAAA,CAAQ,CAACH,KAAK,EAAE,CAAC;YAAAc,gBAAA,EAAAL,KAAA,QACjBX,QAAA,CAAAK,IAAA,CAAK,CAAC,CAAC,CAAC,CAAC,CAAC,CAAC;YAAAW,gBAAA,EAAAH,KAAA,QACXZ,QAAA,CAAAI,IAAA,CAAO;YAAAW,gBAAA,EAAAF,KAAA,EACPR,KAAK;YAAAU,gBAAA,EAAAD,KAAA,EAAAE,yBAAA,EAENC,GAAG;gBAACC,IAAI,EAAEd,IAAI;gBAAAe,QAAA,EAAIC,GAAW;oBAAA,IAAAC,KAAA,GAAAC,OAAA;oBAAAP,gBAAA,EAAAM,KAAA,QAAUD,GAAG,GAAGnB,KAAK,EAAE;oBAAA,OAAAoB,KAAA;gBAAA;aAAM;YAAA,OAAAf,IAAA;QAAA;IAInE,CAAC;CAAA","names":["$prelude0","$splice1","$splice2","$splice3","$splice4","$splice5","$splice6","count","setCount","createSignal","rows","total","_el$","_tmpl$","_el$2","firstChild","_el$3","nextSibling","_el$4","_el$5","_el$6","_$insert","_$createComponent","For","each","children","row","_el$7","_tmpl$2"],"ignoreList":[],"sources":["bundler/repeatable.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: ["rows$un101xyltvx6$5"] },
    { kind: "splice", bindings: ["rows$un101xyltvx6$5"] },
    { kind: "splice", bindings: ["rows$un101xyltvx6$5"] },
    { kind: "splice", bindings: ["rows$un101xyltvx6$5"] },
    { kind: "splice", bindings: ["rows$un101xyltvx6$5"] },
    { kind: "splice", bindings: ["rows$un101xyltvx6$5"] },
  ],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_7 = {
  id: "un101xyltvx6:27:28",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $capture0 => $capture0.length;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA0B+BA,SAAA,IAAAA,SAAI,CAACC,MAAM","names":["$capture0","length"],"ignoreList":[],"sources":["bundler/repeatable.test.tsx"]}',
  params: [{ kind: "capture", key: "rows$un101xyltvx6$5" }],
  dependencies: [],
  scope: "function",
};
const $module_8 = {
  id: "un101xyltvx6:49:13",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()(1);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAgDgBA,QAAA,IAAAA,QAAA,EAAQ,CAAC,CAAC,CAAC","names":["$splice0"],"ignoreList":[],"sources":["bundler/repeatable.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_9 = {
  id: "un101xyltvx6:50:13",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1) => $splice0()(1)(2) + $splice1().length;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAiDgB,CAAAA,QAAA,EAAAC,QAAA,KAAAD,QAAA,EAAK,CAAC,CAAC,CAAC,CAAC,CAAC,CAAC,GAAGC,QAAA,EAAO,CAACC,MAAM","names":["$splice0","$splice1","length"],"ignoreList":[],"sources":["bundler/repeatable.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
const $module_10 = {
  id: "un101xyltvx6:51:13",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAkDgBA,QAAA,IAAAA,QAAA,EAA2B","names":["$splice0"],"ignoreList":[],"sources":["bundler/repeatable.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const cs = prelude.cs;
// A bundle is a function of what was spliced alone: bundling it again, or after
// other bundles, writes the same code. Scripts are where most of the bundler's
// bookkeeping is — their numbers, the names captures print under, the thunks a
// hole feeds — so this is the bundler's own repeatability test with them in.
const doubled = cs.create($module_2, []);
const pair = cs.create($module_3, []);
function Card(props) {
  return cs.create($module_4, [props]);
}
const shared = cs.create($module_5, []);
const page = () =>
  cs.create($module_6, [
    $prelude_1,
    cs.create($module_7, []),
    _jsx(Card, { title: "element" }),
    _jsx(Card, { title: shared }),
    doubled,
    pair,
    shared,
  ]);
const code = async (value) => (await bundle(value)).code;
it("bundles the same every time, with scripts in it", async () => {
  const first = await code(page());
  assert.equal(await code(page()), first);
  // Other bundles in between, sharing its scripts and components.
  await code(cs.create($module_8, [doubled]));
  await code(cs.create($module_9, [pair, shared]));
  await code(cs.create($module_10, [_jsx(Card, { title: "other" })]));
  assert.equal(await code(page()), first);
});
