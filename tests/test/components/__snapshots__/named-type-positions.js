import { it } from "node:test";
import { prelude } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "18nvy8mmm8ydb:5:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    For: require("solid-js").For,\n    createSignal: require("solid-js").createSignal\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAImB;IACRA,GAAA,EAAAC,OAAA,aAAAD,GAAA;IAAKE,YAAA,EAAAD,OAAA,aAAAC;CAAA","names":["For","require","createSignal"],"ignoreList":[],"sources":["components/named-type-positions.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "18nvy8mmm8ydb:21:13",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nconst web_4 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><span>add</span><div>`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<span>`);\nexports.default = $prelude0 => {\n    const { createSignal, For } = $prelude0();\n    return () => {\n        const [rows, setRows] = createSignal([]);\n        const add = row => {\n            setRows([row]);\n        };\n        const label = row => {\n            return row.label;\n        };\n        return (() => {\n            var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling;\n            _el$2.$$click = () => add({\n                id: 1,\n                label: "one"\n            });\n            (0, web_3.insert)(_el$3, (0, web_4.createComponent)(For, {\n                get each() {\n                    return rows();\n                },\n                children: row => (() => {\n                    var _el$4 = _tmpl$2();\n                    (0, web_3.insert)(_el$4, () => label(row));\n                    return _el$4;\n                })()\n            }));\n            return _el$;\n        })();\n    };\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;;kBAoBgBA,SAAA;;WAAA;QACd,MAAM,CAACC,IAAI,EAAEC,OAAO,CAAC,GAAGC,YAAY,CAAQ,EAAE,CAAC;QAC/C,MAAMC,GAAG,GAAIC,GAAQ;YACnBH,OAAO,CAAC,CAACG,GAAG,CAAC,CAAC;QAChB,CAAC;QACD,MAAMC,KAAK,GAAID,GAAQ;YACrB,OAAOA,GAAG,CAACC,KAAK;QAClB,CAAC;QACD;YAAA,IAAAC,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA;YAAAH,KAAA,CAAAI,OAAA,GAEmB,MAAMT,GAAG,CAAC;gBAAEU,EAAE,EAAE,CAAC;gBAAER,KAAK,EAAE;aAAO,CAAC;YAAAS,gBAAA,EAAAJ,KAAA,EAAAK,yBAAA,EAE9CC,GAAG;gBAAA,IAACC,IAAIA;oBAAA,OAAEjB,IAAI,EAAE;gBAAA;gBAAAkB,QAAA,EAAId,GAAQ;oBAAA,IAAAe,KAAA,GAAAC,OAAA;oBAAAN,gBAAA,EAAAK,KAAA,QAAYd,KAAK,CAACD,GAAG,CAAC;oBAAA,OAAAe,KAAA;gBAAA;aAAQ;YAAA,OAAAb,IAAA;QAAA;IAInE,CAAC;CAAA;AAAAe,wBAAA","names":["$prelude0","rows","setRows","createSignal","add","row","label","_el$","_tmpl$","_el$2","firstChild","_el$3","nextSibling","$$click","id","_$insert","_$createComponent","For","each","children","_el$4","_tmpl$2","_$delegateEvents"],"ignoreList":[],"sources":["components/named-type-positions.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_3 = {
  id: "18nvy8mmm8ydb:40:32",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Rows => (0, web_1.createComponent)($Rows, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAuCmCA,QAAA,KAAAC,KAAA,IAAAC,yBAAA,EAACD,KAAK,KAAG,EAARD,QAAA,EAAK,CAAG","names":["$splice0","$Rows","_$createComponent"],"ignoreList":[],"sources":["components/named-type-positions.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const cs = prelude.cs;
const Rows = cs.create($module_2, [$prelude_1]);
it("Rows", async (t) => {
  await snapshotCase(t, "Rows", cs.create($module_3, [Rows]));
});
