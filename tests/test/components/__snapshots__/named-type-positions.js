import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "24364h4892zsm:5:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAIiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["components/named-type-positions.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "24364h4892zsm:19:13",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nconst web_4 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><span>add</span><div>`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<span>`);\nexports.default = ($splice0, $splice1) => () => {\n    const [rows, setRows] = $splice0().createSignal([]);\n    const add = row => {\n        setRows([row]);\n    };\n    const label = row => {\n        return row.label;\n    };\n    return (() => {\n        var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling;\n        _el$2.$$click = () => add({\n            id: 1,\n            label: "one"\n        });\n        (0, web_4.insert)(_el$3, () => ($Solid => (0, web_3.createComponent)($Solid.For, {\n            get each() {\n                return rows();\n            },\n            children: row => (() => {\n                var _el$4 = _tmpl$2();\n                (0, web_4.insert)(_el$4, () => label(row));\n                return _el$4;\n            })()\n        }))($splice1()));\n        return _el$;\n    })();\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;;kBAkBgB,CAAAA,QAAA,EAAAC,QAAA;IACd,MAAM,CAACC,IAAI,EAAEC,OAAO,CAAC,GAAGH,QAAA,EAAM,CAACI,YAAY,CAAQ,EAAE,CAAC;IACtD,MAAMC,GAAG,GAAIC,GAAQ;QACnBH,OAAO,CAAC,CAACG,GAAG,CAAC,CAAC;IAChB,CAAC;IACD,MAAMC,KAAK,GAAID,GAAQ;QACrB,OAAOA,GAAG,CAACC,KAAK;IAClB,CAAC;IACD;QAAA,IAAAC,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA;QAAAH,KAAA,CAAAI,OAAA,GAEmB,MAAMT,GAAG,CAAC;YAAEU,EAAE,EAAE,CAAC;YAAER,KAAK,EAAE;SAAO,CAAC;QAAAS,gBAAA,EAAAJ,KAAA,QAE/C,CAAAK,MAAA,IAAAC,yBAAA,EAACD,MAAM,CAACE,GAAG;YAAA,IAACC,IAAIA;gBAAA,OAAElB,IAAI,EAAE;YAAA;YAAAmB,QAAA,EACpBf,GAAQ;gBAAA,IAAAgB,KAAA,GAAAC,OAAA;gBAAAP,gBAAA,EAAAM,KAAA,QAAYf,KAAK,CAACD,GAAG,CAAC;gBAAA,OAAAgB,KAAA;YAAA;SAAQ,CAC7B,EAFZrB,QAAA,EAAM,CAGT;QAAA,OAAAO,IAAA;IAAA;AAGN,CAAC;AAAAgB,wBAAA","names":["$splice0","$splice1","rows","setRows","createSignal","add","row","label","_el$","_tmpl$","_el$2","firstChild","_el$3","nextSibling","$$click","id","_$insert","$Solid","_$createComponent","For","each","children","_el$4","_tmpl$2","_$delegateEvents"],"ignoreList":[],"sources":["components/named-type-positions.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_3 = {
  id: "24364h4892zsm:40:32",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Rows => (0, web_1.createComponent)($Rows, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAuCmCA,QAAA,KAAAC,KAAA,IAAAC,yBAAA,EAACD,KAAK,KAAG,EAARD,QAAA,EAAK,CAAG","names":["$splice0","$Rows","_$createComponent"],"ignoreList":[],"sources":["components/named-type-positions.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const Solid = cs.create($module_1, []);
const Rows = cs.create($module_2, [Solid, Solid]);
it("Rows", async (t) => {
  await snapshotCase(t, "Rows", cs.create($module_3, [Rows]));
});
