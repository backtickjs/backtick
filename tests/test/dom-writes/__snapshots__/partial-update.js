import assert from "node:assert/strict";
import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { watchWrites } from "./writes.ts";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "1u9bs7nen24mv:10:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBASiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["dom-writes/partial-update.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "1u9bs7nen24mv:15:15",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nconst web_4 = require("solid-js/web");\nconst web_5 = require("solid-js/web");\nconst web_6 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><button>update</button><table><tbody>`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<tr><td>`);\nexports.default = ($splice0, $splice1) => () => {\n    const rows = [1, 2, 3, 4].map(id => ({\n        id: id,\n        label: $splice0().createSignal("row " + id)\n    }));\n    const update = () => {\n        for (let index = 0; index < rows.length; index = index + 2) {\n            const label = rows[index].label;\n            label[1](label[0]() + " !!!");\n        }\n    };\n    return (() => {\n        var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling, _el$4 = _el$3.firstChild;\n        _el$2.$$click = update;\n        (0, web_6.insert)(_el$4, () => ($Solid => (0, web_5.createComponent)($Solid.For, {\n            each: rows,\n            children: row => (() => {\n                var _el$5 = _tmpl$2(), _el$6 = _el$5.firstChild;\n                (0, web_6.insert)(_el$6, () => row.label[0]());\n                (0, web_4.effect)(() => (0, web_3.setAttribute)(_el$5, "id", "row-" + row.id));\n                return _el$5;\n            })()\n        }))($splice1()));\n        return _el$;\n    })();\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;;;;kBAckB,CAAAA,QAAA,EAAAC,QAAA;IAChB,MAAMC,IAAI,GAAG,CAAC,CAAC,EAAE,CAAC,EAAE,CAAC,EAAE,CAAC,CAAC,CAACC,GAAG,CAAEC,EAAU,KAAM;QAC7CA,EAAE,EAAEA,EAAE;QACNC,KAAK,EAAEL,QAAA,EAAM,CAACM,YAAY,CAAC,MAAM,GAAGF,EAAE;KACvC,CAAC,CAAC;IACH,MAAMG,MAAM,GAAGA,GAAA;QACb,KAAK,IAAIC,KAAK,GAAG,CAAC,EAAEA,KAAK,GAAGN,IAAI,CAACO,MAAM,EAAED,KAAK,GAAGA,KAAK,GAAG,CAAC,EAAE;YAC1D,MAAMH,KAAK,GAAGH,IAAI,CAACM,KAAK,CAAC,CAACH,KAAK;YAC/BA,KAAK,CAAC,CAAC,CAAC,CAACA,KAAK,CAAC,CAAC,CAAC,EAAE,GAAG,MAAM,CAAC;QAC/B;IACF,CAAC;IACD;QAAA,IAAAK,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAD,UAAA;QAAAD,KAAA,CAAAK,OAAA,GAEqBV,MAAM;QAAAW,gBAAA,EAAAF,KAAA,QAGnB,CAAAG,MAAA,IAAAC,yBAAA,EAACD,MAAM,CAACE,GAAG;YAACC,IAAI,EAAEpB,IAAI;YAAAqB,QAAA,EAClBC,GAA0C;gBAAA,IAAAC,KAAA,GAAAC,OAAA,IAAAC,KAAA,GAAAF,KAAA,CAAAZ,UAAA;gBAAAK,gBAAA,EAAAS,KAAA,QAEnCH,GAAG,CAACnB,KAAK,CAAC,CAAC,CAAC,EAAE;gBAAAuB,gBAAA,QAAAC,sBAAA,EAAAJ,KAAA,QADb,MAAM,GAAGD,GAAG,CAACpB,EAAE;gBAAA,OAAAqB,KAAA;YAAA;SAGxB,CACU,EANZxB,QAAA,EAAM,CAOT;QAAA,OAAAS,IAAA;IAAA;AAIR,CAAC;AAAAoB,wBAAA","names":["$splice0","$splice1","rows","map","id","label","createSignal","update","index","length","_el$","_tmpl$","_el$2","firstChild","_el$3","nextSibling","_el$4","$$click","_$insert","$Solid","_$createComponent","For","each","children","row","_el$5","_tmpl$2","_el$6","_$effect","_$setAttribute","_$delegateEvents"],"ignoreList":[],"sources":["dom-writes/partial-update.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_3 = {
  id: "1u9bs7nen24mv:45:52",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Labels => (0, web_1.createComponent)($Labels, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBA4CuDA,QAAA,KAAAC,OAAA,IAAAC,yBAAA,EAACD,OAAO,KAAG,EAAVD,QAAA,EAAO,CAAG","names":["$splice0","$Labels","_$createComponent"],"ignoreList":[],"sources":["dom-writes/partial-update.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const Solid = cs.create($module_1, []);
// js-framework-benchmark's "partial update": every other row's label grows,
// and each label is a signal of its own. Writing one is a write to that row's
// text, and nothing else: no row is rebuilt, and no other row hears of it.
const Labels = cs.create($module_2, [Solid, Solid]);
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
