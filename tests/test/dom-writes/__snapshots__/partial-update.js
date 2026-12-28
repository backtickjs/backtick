import assert from "node:assert/strict";
import { it } from "node:test";
import { prelude } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { watchWrites } from "./writes.ts";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "2747r48xu1do6:10:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    For: require("solid-js").For,\n    createSignal: require("solid-js").createSignal\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBASmB;IACRA,GAAA,EAAAC,OAAA,aAAAD,GAAA;IAAKE,YAAA,EAAAD,OAAA,aAAAC;CAAA","names":["For","require","createSignal"],"ignoreList":[],"sources":["dom-writes/partial-update.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "2747r48xu1do6:17:15",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nconst web_4 = require("solid-js/web");\nconst web_5 = require("solid-js/web");\nconst web_6 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><button>update</button><table><tbody>`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<tr><td>`);\nexports.default = $prelude0 => {\n    const { createSignal, For } = $prelude0();\n    return () => {\n        const rows = [1, 2, 3, 4].map(id => ({\n            id: id,\n            label: createSignal("row " + id)\n        }));\n        const update = () => {\n            for (let index = 0; index < rows.length; index = index + 2) {\n                const label = rows[index].label;\n                label[1](label[0]() + " !!!");\n            }\n        };\n        return (() => {\n            var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling, _el$4 = _el$3.firstChild;\n            _el$2.$$click = update;\n            (0, web_5.insert)(_el$4, (0, web_6.createComponent)(For, {\n                each: rows,\n                children: row => (() => {\n                    var _el$5 = _tmpl$2(), _el$6 = _el$5.firstChild;\n                    (0, web_5.insert)(_el$6, () => row.label[0]());\n                    (0, web_4.effect)(() => (0, web_3.setAttribute)(_el$5, "id", "row-" + row.id));\n                    return _el$5;\n                })()\n            }));\n            return _el$;\n        })();\n    };\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;;;;kBAgBkBA,SAAA;;WAAA;QAChB,MAAMC,IAAI,GAAG,CAAC,CAAC,EAAE,CAAC,EAAE,CAAC,EAAE,CAAC,CAAC,CAACC,GAAG,CAAEC,EAAU,KAAM;YAC7CA,EAAE,EAAEA,EAAE;YACNC,KAAK,EAAEC,YAAY,CAAC,MAAM,GAAGF,EAAE;SAChC,CAAC,CAAC;QACH,MAAMG,MAAM,GAAGA,GAAA;YACb,KAAK,IAAIC,KAAK,GAAG,CAAC,EAAEA,KAAK,GAAGN,IAAI,CAACO,MAAM,EAAED,KAAK,GAAGA,KAAK,GAAG,CAAC,EAAE;gBAC1D,MAAMH,KAAK,GAAGH,IAAI,CAACM,KAAK,CAAC,CAACH,KAAK;gBAC/BA,KAAK,CAAC,CAAC,CAAC,CAACA,KAAK,CAAC,CAAC,CAAC,EAAE,GAAG,MAAM,CAAC;YAC/B;QACF,CAAC;QACD;YAAA,IAAAK,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAD,UAAA;YAAAD,KAAA,CAAAK,OAAA,GAEqBV,MAAM;YAAAW,gBAAA,EAAAF,KAAA,EAAAG,yBAAA,EAGlBC,GAAG;gBAACC,IAAI,EAAEnB,IAAI;gBAAAoB,QAAA,EACXC,GAA0C;oBAAA,IAAAC,KAAA,GAAAC,OAAA,IAAAC,KAAA,GAAAF,KAAA,CAAAX,UAAA;oBAAAK,gBAAA,EAAAQ,KAAA,QAEnCH,GAAG,CAAClB,KAAK,CAAC,CAAC,CAAC,EAAE;oBAAAsB,gBAAA,QAAAC,sBAAA,EAAAJ,KAAA,QADb,MAAM,GAAGD,GAAG,CAACnB,EAAE;oBAAA,OAAAoB,KAAA;gBAAA;aAGxB;YAAA,OAAAd,IAAA;QAAA;IAMb,CAAC;CAAA;AAAAmB,wBAAA","names":["$prelude0","rows","map","id","label","createSignal","update","index","length","_el$","_tmpl$","_el$2","firstChild","_el$3","nextSibling","_el$4","$$click","_$insert","_$createComponent","For","each","children","row","_el$5","_tmpl$2","_el$6","_$effect","_$setAttribute","_$delegateEvents"],"ignoreList":[],"sources":["dom-writes/partial-update.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_3 = {
  id: "2747r48xu1do6:47:52",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Labels => (0, web_1.createComponent)($Labels, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBA8CuDA,QAAA,KAAAC,OAAA,IAAAC,yBAAA,EAACD,OAAO,KAAG,EAAVD,QAAA,EAAO,CAAG","names":["$splice0","$Labels","_$createComponent"],"ignoreList":[],"sources":["dom-writes/partial-update.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const cs = prelude.cs;
// js-framework-benchmark's "partial update": every other row's label grows,
// and each label is a signal of its own. Writing one is a write to that row's
// text, and nothing else: no row is rebuilt, and no other row hears of it.
const Labels = cs.create($module_2, [$prelude_1]);
it("a label written changes that label's text and nothing else", async () => {
  const { container } = render(
    await evaluate(() => cs.create($module_3, [Labels])),
  );
  const written = watchWrites(container);
  await userEvent.click(screen.getByRole("button", { name: "update" }));
  assert.deepEqual(written(), [
    'text: "row 1" → "row 1 !!!"',
    'text: "row 3" → "row 3 !!!"',
  ]);
});
