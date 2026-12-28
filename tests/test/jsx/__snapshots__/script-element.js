import { it } from "node:test";
import { prelude } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "2ondlw8lnj1lh:5:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createSignal: require("solid-js").createSignal\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAImB;IACRA,YAAA,EAAAC,OAAA,aAAAD;CAAA","names":["createSignal","require"],"ignoreList":[],"sources":["jsx/script-element.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "2ondlw8lnj1lh:13:13",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nconst web_4 = require("solid-js/web");\nconst web_5 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><span></span><span style=font-size:8px>fixed</span><span>held`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<div style=padding:0>`);\nexports.default = $prelude0 => {\n    const { createSignal } = $prelude0();\n    return () => {\n        const [label, setLabel] = createSignal("hi");\n        const row = size => {\n            const css = "font-size: " + size + "px";\n            const press = () => setLabel("held");\n            return (() => {\n                var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling, _el$4 = _el$3.nextSibling;\n                _el$2.$$click = () => setLabel("pressed");\n                (0, web_5.insert)(_el$2, label);\n                _el$4.$$click = press;\n                (0, web_4.effect)(_p$ => {\n                    var _v$ = css, _v$2 = css, _v$3 = css;\n                    _p$.e = (0, web_3.style)(_el$, _v$, _p$.e);\n                    _p$.t = (0, web_3.style)(_el$2, _v$2, _p$.t);\n                    _p$.a = (0, web_3.style)(_el$4, _v$3, _p$.a);\n                    return _p$;\n                }, {\n                    e: undefined,\n                    t: undefined,\n                    a: undefined\n                });\n                return _el$;\n            })();\n        };\n        return (() => {\n            var _el$5 = _tmpl$2();\n            (0, web_5.insert)(_el$5, () => row(12));\n            return _el$5;\n        })();\n    };\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;;;kBAYgBA,SAAA;;WAAA;QACd,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGC,YAAY,CAAC,IAAI,CAAC;QAI5C,MAAMC,GAAG,GAAIC,IAAY;YACvB,MAAMC,GAAG,GAAG,aAAa,GAAGD,IAAI,GAAG,IAAI;YACvC,MAAME,KAAK,GAAGA,GAAA,GAAML,QAAQ,CAAC,MAAM,CAAC;YACpC;gBAAA,IAAAM,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAC,WAAA;gBAAAH,KAAA,CAAAK,OAAA,GAE+B,MAAMb,QAAQ,CAAC,SAAS,CAAC;gBAAAc,gBAAA,EAAAN,KAAA,EACjDT,KAAK;gBAAAa,KAAA,CAAAC,OAAA,GAGmBR,KAAK;gBAAAU,gBAAA,EAAAC,GAAA;oBAAA,IAAAC,GAAA,GALtBb,GAAG,EAAAc,IAAA,GACAd,GAAG,EAAAe,IAAA,GAIHf,GAAG;oBAAAY,GAAA,CAAAI,CAAA,GAAAC,eAAA,EAAAf,IAAA,EAAAW,GAAA,EAAAD,GAAA,CAAAI,CAAA;oBAAAJ,GAAA,CAAAM,CAAA,GAAAD,eAAA,EAAAb,KAAA,EAAAU,IAAA,EAAAF,GAAA,CAAAM,CAAA;oBAAAN,GAAA,CAAAO,CAAA,GAAAF,eAAA,EAAAT,KAAA,EAAAO,IAAA,EAAAH,GAAA,CAAAO,CAAA;oBAAA,OAAAP,GAAA;gBAAA;oBAAAI,CAAA,EAAAI,SAAA;oBAAAF,CAAA,EAAAE,SAAA;oBAAAD,CAAA,EAAAC;iBAAA;gBAAA,OAAAlB,IAAA;YAAA;QAKtB,CAAC;QAED;YAAA,IAAAmB,KAAA,GAAAC,OAAA;YAAAZ,gBAAA,EAAAW,KAAA,QAAgCvB,GAAG,CAAC,EAAE,CAAC;YAAA,OAAAuB,KAAA;QAAA;IACzC,CAAC;CAAA;AAAAE,wBAAA","names":["$prelude0","label","setLabel","createSignal","row","size","css","press","_el$","_tmpl$","_el$2","firstChild","_el$3","nextSibling","_el$4","$$click","_$insert","_$effect","_p$","_v$","_v$2","_v$3","e","_$style","t","a","undefined","_el$5","_tmpl$2","_$delegateEvents"],"ignoreList":[],"sources":["jsx/script-element.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_3 = {
  id: "2ondlw8lnj1lh:38:32",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Card => (0, web_1.createComponent)($Card, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAqCmCA,QAAA,KAAAC,KAAA,IAAAC,yBAAA,EAACD,KAAK,KAAG,EAARD,QAAA,EAAK,CAAG","names":["$splice0","$Card","_$createComponent"],"ignoreList":[],"sources":["jsx/script-element.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const cs = prelude.cs;
// An element a script writes, rather than one the host wrote and the script
// spliced in. What it lowers to is the node a tree entry builds, so the two
// spellings draw the same thing — the difference is where the element is
// written, not what it is.
const Card = cs.create($module_2, [$prelude_1]);
it("Card", async (t) => {
  await snapshotCase(t, "Card", cs.create($module_3, [Card]));
});
