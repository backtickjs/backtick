import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "lzfgi3om6ro5:11:13",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<h2>`);\nexports.default = () => props => (() => {\n    var _el$ = _tmpl$();\n    (0, web_2.insert)(_el$, () => props.title);\n    return _el$;\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBAUgB,MAACA,KAAwB;IAAA,IAAAC,IAAA,GAAAC,MAAA;IAAAC,gBAAA,EAAAF,IAAA,QAAUD,KAAK,CAACI,KAAK;IAAA,OAAAH,IAAA;AAAA,IAAM","names":["props","_el$","_tmpl$","_$insert","title"],"ignoreList":[],"sources":["captures/script-bound-tag-capture-shadow.test.tsx"]}',
  dependencies: ["solid-js/web"],
  params: [],
  kind: "function",
  scope: "module",
};
const $module1 = {
  id: "lzfgi3om6ro5:16:9",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<i>`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<p>`);\nexports.default = ($splice0, $splice1) => (() => {\n    const Card = props => (() => {\n        var _el$ = _tmpl$();\n        (0, web_2.insert)(_el$, () => $splice0() + props.n);\n        return _el$;\n    })();\n    return (() => {\n        var _el$2 = _tmpl$2();\n        (0, web_2.insert)(_el$2, () => $splice1(Card));\n        return _el$2;\n    })();\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBAeY,CAAAA,QAAA,EAAAC,QAAA,MAAC;IACT,MAAMC,IAAI,GAAIC,KAAoB;QAAA,IAAAC,IAAA,GAAAC,MAAA;QAAAC,gBAAA,EAAAF,IAAA,QAASJ,QAAA,EAAM,GAAGG,KAAK,CAACI,CAAC;QAAA,OAAAH,IAAA;IAAA,IAAK;IAChE;QAAA,IAAAI,KAAA,GAAAC,OAAA;QAAAH,gBAAA,EAAAE,KAAA,QAAWP,QAAA,CAAAC,IAAA,CAAqB;QAAA,OAAAM,KAAA;IAAA;AAClC,CAAC,GAAG","names":["$splice0","$splice1","Card","props","_el$","_tmpl$","_$insert","n","_el$2","_tmpl$2"],"ignoreList":[],"sources":["captures/script-bound-tag-capture-shadow.test.tsx"]}',
  dependencies: ["solid-js/web"],
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: ["Card$lzfgi3om6ro5$1"] },
  ],
  kind: "expression",
  scope: "function",
};
const $module2 = {
  id: "lzfgi3om6ro5:18:17",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $capture0 => (0, web_1.createComponent)($capture0, {\n    n: 1\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAiBoBA,SAAA,IAAAC,yBAAA,EAACD,SAAI;IAACE,CAAC,EAAE;CAAC,CAAI","names":["$capture0","_$createComponent","n"],"ignoreList":[],"sources":["captures/script-bound-tag-capture-shadow.test.tsx"]}',
  dependencies: ["solid-js/web"],
  params: [{ kind: "capture", key: "Card$lzfgi3om6ro5$1" }],
  kind: "expression",
  scope: "function",
};
const $module3 = {
  id: "lzfgi3om6ro5:26:4",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div>`);\nexports.default = ($splice0, $splice1, $splice2) => (() => {\n    var _el$ = _tmpl$();\n    (0, web_3.insert)(_el$, () => ($Card => (0, web_2.createComponent)($Card, {\n        title: "host"\n    }))($splice0()), null);\n    (0, web_3.insert)(_el$, $splice1, null);\n    (0, web_3.insert)(_el$, $splice2, null);\n    return _el$;\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAyBO,CAAAA,QAAA,EAAAC,QAAA,EAAAC,QAAA;IAAA,IAAAC,IAAA,GAAAC,MAAA;IAAAC,gBAAA,EAAAF,IAAA,QAEC,CAAAG,KAAA,IAAAC,yBAAA,EAACD,KAAK;QAACE,KAAK;KAAA,CAAU,EAArBR,QAAA,EAAK,CACN;IAAAK,gBAAA,EAAAF,IAAA,EAACF,QAAA;IAAAI,gBAAA,EAAAF,IAAA,EACAD,QAAA;IAAA,OAAAC,IAAA;AAAA,IAEJ","names":["$splice0","$splice1","$splice2","_el$","_tmpl$","_$insert","$Card","_$createComponent","title"],"ignoreList":[],"sources":["captures/script-bound-tag-capture-shadow.test.tsx"]}',
  dependencies: ["solid-js/web"],
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  kind: "expression",
  scope: "function",
};
const $module4 = {
  id: "lzfgi3om6ro5:29:20",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => "a";\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA4BuB,SAAG","names":[],"ignoreList":[],"sources":["captures/script-bound-tag-capture-shadow.test.tsx"]}',
  dependencies: [],
  params: [],
  kind: "expression",
  scope: "function",
};
const $module5 = {
  id: "lzfgi3om6ro5:30:20",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => "b";\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA6BuB,SAAG","names":[],"ignoreList":[],"sources":["captures/script-bound-tag-capture-shadow.test.tsx"]}',
  dependencies: [],
  params: [],
  kind: "expression",
  scope: "function",
};
const $module6 = {
  id: "lzfgi3om6ro5:43:4",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div>`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<section>`), _tmpl$3 = /*#__PURE__*/ (0, web_1.template)(`<i>`);\nexports.default = $splice0 => (() => {\n    const twice = Card => (() => {\n        var _el$ = _tmpl$();\n        (0, web_2.insert)(_el$, (0, web_3.createComponent)(Card, {\n            n: 1\n        }), null);\n        (0, web_2.insert)(_el$, (0, web_3.createComponent)(Card, {\n            n: 2\n        }), null);\n        return _el$;\n    })();\n    return (() => {\n        var _el$2 = _tmpl$2();\n        (0, web_2.insert)(_el$2, () => ($Card => (0, web_3.createComponent)($Card, {\n            title: "host"\n        }))($splice0()), null);\n        (0, web_2.insert)(_el$2, () => twice(props => (() => {\n            var _el$3 = _tmpl$3();\n            (0, web_2.insert)(_el$3, () => "row " + props.n);\n            return _el$3;\n        })()), null);\n        return _el$2;\n    })();\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBA0COA,QAAA,KAAC;IACF,MAAMC,KAAK,GAAIC,IAA2C;QAAA,IAAAC,IAAA,GAAAC,MAAA;QAAAC,gBAAA,EAAAF,IAAA,EAAAG,yBAAA,EAErDJ,IAAI;YAACK,CAAC,EAAE;SAAC;QAAAF,gBAAA,EAAAF,IAAA,EAAAG,yBAAA,EACTJ,IAAI;YAACK,CAAC,EAAE;SAAC;QAAA,OAAAJ,IAAA;IAAA,IAEb;IAED;QAAA,IAAAK,KAAA,GAAAC,OAAA;QAAAJ,gBAAA,EAAAG,KAAA,QAEI,CAAAE,KAAA,IAAAJ,yBAAA,EAACI,KAAK;YAACC,KAAK;SAAA,CAAU,EAArBX,QAAA,EAAK,CACN;QAAAK,gBAAA,EAAAG,KAAA,QAACP,KAAK,CAAEW,KAAoB;YAAA,IAAAC,KAAA,GAAAC,OAAA;YAAAT,gBAAA,EAAAQ,KAAA,QACtB,MAAM,GAAGD,KAAK,CAACL,CAAC;YAAA,OAAAM,KAAA;QAAA,IACrB,CAAC;QAAA,OAAAL,KAAA;IAAA;AAGR,CAAC,GAAG","names":["$splice0","twice","Card","_el$","_tmpl$","_$insert","_$createComponent","n","_el$2","_tmpl$2","$Card","title","props","_el$3","_tmpl$3"],"ignoreList":[],"sources":["captures/script-bound-tag-capture-shadow.test.tsx"]}',
  dependencies: ["solid-js/web"],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
// A client component the host holds, and a binding of the same name an
// enclosing script holds. Scope decides: the nested script's `<Card>` is the
// captured function, and only the one outside every script binding it is the
// host's.
const Card = cs.create($module0, []);
// Instantiated twice with different labels, so the enclosing script is
// polymorphic and its nested script's captures arrive through a thunk.
function labelled(label) {
  return cs.create($module1, [label, cs.create($module2, [])]);
}
it("scriptBoundTagCaptureShadow", async (t) => {
  await snapshotCase(
    t,
    "scriptBoundTagCaptureShadow",
    cs.create($module3, [
      Card,
      labelled(cs.create($module4, [])),
      labelled(cs.create($module5, [])),
    ]),
  );
});
// Which tag names a function the script holds is the scope rule every name
// follows. Inside the arrow, `Card` is its parameter; outside it, the same
// name is the host's component.
it("scriptBoundTagScope", async (t) => {
  await snapshotCase(t, "scriptBoundTagScope", cs.create($module6, [Card]));
});
