import { it } from "node:test";
import { prelude } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "2e5p65lyop6fk:6:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    For: require("solid-js").For,\n    createSignal: require("solid-js").createSignal\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAKmB;IACRA,GAAA,EAAAC,OAAA,aAAAD,GAAA;IAAKE,YAAA,EAAAD,OAAA,aAAAC;CAAA","names":["For","require","createSignal"],"ignoreList":[],"sources":["state/member-state.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "2e5p65lyop6fk:22:19",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nconst web_4 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><ul class=rows>`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<li>`);\nexports.default = $prelude0 => {\n    const { createSignal, For } = $prelude0();\n    return () => {\n        const build = from => {\n            return Array.from({\n                length: 3\n            }, (_, at) => {\n                return {\n                    id: from + at,\n                    label: createSignal("row " + (from + at))\n                };\n            });\n        };\n        const [held, setHeld] = createSignal(build(1));\n        return (() => {\n            var _el$ = _tmpl$(), _el$2 = _el$.firstChild;\n            (0, web_3.insert)(_el$2, (0, web_4.createComponent)(For, {\n                get each() {\n                    return held();\n                },\n                children: row => (() => {\n                    var _el$3 = _tmpl$2();\n                    _el$3.$$click = () => row.label[1]("pressed");\n                    (0, web_3.insert)(_el$3, () => row.label[0]());\n                    return _el$3;\n                })()\n            }));\n            return _el$;\n        })();\n    };\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;;kBAqBsBA,SAAA;;WAAA;QACpB,MAAMC,KAAK,GAAIC,IAAY;YACzB,OAAOC,KAAK,CAACD,IAAI,CAAC;gBAAEE,MAAM,EAAE;aAAG,EAAE,CAACC,CAAC,EAAEC,EAAE;gBACrC,OAAO;oBACLC,EAAE,EAAEL,IAAI,GAAGI,EAAE;oBACbE,KAAK,EAAEC,YAAY,CAAC,MAAM,IAAIP,IAAI,GAAGI,EAAE,CAAC;iBACzC;YACH,CAAC,CAAC;QACJ,CAAC;QAED,MAAM,CAACI,IAAI,EAAEC,OAAO,CAAC,GAAGF,YAAY,CAACR,KAAK,CAAC,CAAC,CAAC,CAAC;QAE9C;YAAA,IAAAW,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA;YAAAC,gBAAA,EAAAF,KAAA,EAAAG,yBAAA,EAGOC,GAAG;gBAAA,IAACC,IAAIA;oBAAA,OAAET,IAAI,EAAE;gBAAA;gBAAAU,QAAA,EACbC,GAAQ;oBAAA,IAAAC,KAAA,GAAAC,OAAA;oBAAAD,KAAA,CAAAE,OAAA,GACK,MAAMH,GAAG,CAACb,KAAK,CAAC,CAAC,CAAC,CAAC,SAAS,CAAC;oBAAAQ,gBAAA,EAAAM,KAAA,QAAGD,GAAG,CAACb,KAAK,CAAC,CAAC,CAAC,EAAE;oBAAA,OAAAc,KAAA;gBAAA;aAC5D;YAAA,OAAAV,IAAA;QAAA;IAKX,CAAC;CAAA;AAAAa,wBAAA","names":["$prelude0","build","from","Array","length","_","at","id","label","createSignal","held","setHeld","_el$","_tmpl$","_el$2","firstChild","_$insert","_$createComponent","For","each","children","row","_el$3","_tmpl$2","$$click","_$delegateEvents"],"ignoreList":[],"sources":["state/member-state.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_3 = {
  id: "2e5p65lyop6fk:48:38",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($MemberRows => (0, web_1.createComponent)($MemberRows, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBA+CyCA,QAAA,KAAAC,WAAA,IAAAC,yBAAA,EAACD,WAAW,KAAG,EAAdD,QAAA,EAAW,CAAG","names":["$splice0","$MemberRows","_$createComponent"],"ignoreList":[],"sources":["state/member-state.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const cs = prelude.cs;
// A list whose members carry storage of their own: `build` declares a signal per
// row, and the signal the list reads holds those signals along with the rows.
// A press writes into one row's signal, so only what read it runs again —
// the array is the array it was, and no other row moves.
//
// What a signal starts at is the other half of this: the initial is a call
// here, not data, which is what a signal declared where it is evaluated allows.
const MemberRows = cs.create($module_2, [$prelude_1]);
it("MemberRows", async (t) => {
  await snapshotCase(t, "MemberRows", cs.create($module_3, [MemberRows]));
});
