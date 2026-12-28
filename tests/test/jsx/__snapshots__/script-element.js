import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "3i92s2laxdgnb:5:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAIiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["jsx/script-element.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "3i92s2laxdgnb:11:13",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nconst web_4 = require("solid-js/web");\nconst web_5 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><span></span><span style=font-size:8px>fixed</span><span>held`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<div style=padding:0>`);\nexports.default = $splice0 => () => {\n    const [label, setLabel] = $splice0().createSignal("hi");\n    const row = size => {\n        const css = "font-size: " + size + "px";\n        const press = () => setLabel("held");\n        return (() => {\n            var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling, _el$4 = _el$3.nextSibling;\n            _el$2.$$click = () => setLabel("pressed");\n            (0, web_5.insert)(_el$2, label);\n            _el$4.$$click = press;\n            (0, web_4.effect)(_p$ => {\n                var _v$ = css, _v$2 = css, _v$3 = css;\n                _p$.e = (0, web_3.style)(_el$, _v$, _p$.e);\n                _p$.t = (0, web_3.style)(_el$2, _v$2, _p$.t);\n                _p$.a = (0, web_3.style)(_el$4, _v$3, _p$.a);\n                return _p$;\n            }, {\n                e: undefined,\n                t: undefined,\n                a: undefined\n            });\n            return _el$;\n        })();\n    };\n    return (() => {\n        var _el$5 = _tmpl$2();\n        (0, web_5.insert)(_el$5, () => row(12));\n        return _el$5;\n    })();\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;;;kBAUgBA,QAAA;IACd,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGF,QAAA,EAAM,CAACG,YAAY,CAAC,IAAI,CAAC;IAInD,MAAMC,GAAG,GAAIC,IAAY;QACvB,MAAMC,GAAG,GAAG,aAAa,GAAGD,IAAI,GAAG,IAAI;QACvC,MAAME,KAAK,GAAGA,GAAA,GAAML,QAAQ,CAAC,MAAM,CAAC;QACpC;YAAA,IAAAM,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAC,WAAA;YAAAH,KAAA,CAAAK,OAAA,GAE+B,MAAMb,QAAQ,CAAC,SAAS,CAAC;YAAAc,gBAAA,EAAAN,KAAA,EACjDT,KAAK;YAAAa,KAAA,CAAAC,OAAA,GAGmBR,KAAK;YAAAU,gBAAA,EAAAC,GAAA;gBAAA,IAAAC,GAAA,GALtBb,GAAG,EAAAc,IAAA,GACAd,GAAG,EAAAe,IAAA,GAIHf,GAAG;gBAAAY,GAAA,CAAAI,CAAA,GAAAC,eAAA,EAAAf,IAAA,EAAAW,GAAA,EAAAD,GAAA,CAAAI,CAAA;gBAAAJ,GAAA,CAAAM,CAAA,GAAAD,eAAA,EAAAb,KAAA,EAAAU,IAAA,EAAAF,GAAA,CAAAM,CAAA;gBAAAN,GAAA,CAAAO,CAAA,GAAAF,eAAA,EAAAT,KAAA,EAAAO,IAAA,EAAAH,GAAA,CAAAO,CAAA;gBAAA,OAAAP,GAAA;YAAA;gBAAAI,CAAA,EAAAI,SAAA;gBAAAF,CAAA,EAAAE,SAAA;gBAAAD,CAAA,EAAAC;aAAA;YAAA,OAAAlB,IAAA;QAAA;IAKtB,CAAC;IAED;QAAA,IAAAmB,KAAA,GAAAC,OAAA;QAAAZ,gBAAA,EAAAW,KAAA,QAAgCvB,GAAG,CAAC,EAAE,CAAC;QAAA,OAAAuB,KAAA;IAAA;AACzC,CAAC;AAAAE,wBAAA","names":["$splice0","label","setLabel","createSignal","row","size","css","press","_el$","_tmpl$","_el$2","firstChild","_el$3","nextSibling","_el$4","$$click","_$insert","_$effect","_p$","_v$","_v$2","_v$3","e","_$style","t","a","undefined","_el$5","_tmpl$2","_$delegateEvents"],"ignoreList":[],"sources":["jsx/script-element.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_3 = {
  id: "3i92s2laxdgnb:36:32",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Card => (0, web_1.createComponent)($Card, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAmCmCA,QAAA,KAAAC,KAAA,IAAAC,yBAAA,EAACD,KAAK,KAAG,EAARD,QAAA,EAAK,CAAG","names":["$splice0","$Card","_$createComponent"],"ignoreList":[],"sources":["jsx/script-element.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const Solid = cs.create($module_1, []);
// An element a script writes, rather than one the host wrote and the script
// spliced in. What it lowers to is the node a tree entry builds, so the two
// spellings draw the same thing — the difference is where the element is
// written, not what it is.
const Card = cs.create($module_2, [Solid]);
it("Card", async (t) => {
  await snapshotCase(t, "Card", cs.create($module_3, [Card]));
});
