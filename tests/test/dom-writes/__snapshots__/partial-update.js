import assert from "node:assert/strict";
import { it } from "node:test";
import { cs } from "@backtickjs/core";
const createSignal = {
  "@backtickjs": "ClientImport",
  name: "createSignal",
  from: "solid-js",
  version: "1.9.14",
};
const For = {
  "@backtickjs": "ClientImport",
  name: "For",
  from: "solid-js",
  version: "1.9.14",
};
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { watchWrites } from "./writes.ts";
import { evaluate } from "../evaluate.ts";
const $module0 = {
  id: "uhy6an7mvsn4:14:15",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nconst web_4 = require("solid-js/web");\nconst web_5 = require("solid-js/web");\nconst web_6 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><button>update</button><table><tbody>`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<tr><td>`);\nexports.default = ($splice0, $splice1) => () => {\n    const rows = [1, 2, 3, 4].map(id => ({\n        id: id,\n        label: $splice0()("row " + id)\n    }));\n    const update = () => {\n        for (let index = 0; index < rows.length; index = index + 2) {\n            const label = rows[index].label;\n            label[1](label[0]() + " !!!");\n        }\n    };\n    return (() => {\n        var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling, _el$4 = _el$3.firstChild;\n        _el$2.$$click = update;\n        (0, web_6.insert)(_el$4, () => ($For => (0, web_5.createComponent)($For, {\n            each: rows,\n            children: row => (() => {\n                var _el$5 = _tmpl$2(), _el$6 = _el$5.firstChild;\n                (0, web_6.insert)(_el$6, () => row.label[0]());\n                (0, web_4.effect)(() => (0, web_3.setAttribute)(_el$5, "id", "row-" + row.id));\n                return _el$5;\n            })()\n        }))($splice1()));\n        return _el$;\n    })();\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;;;;kBAakB,CAAAA,QAAA,EAAAC,QAAA;IAChB,MAAMC,IAAI,GAAG,CAAC,CAAC,EAAE,CAAC,EAAE,CAAC,EAAE,CAAC,CAAC,CAACC,GAAG,CAAEC,EAAU,KAAM;QAC7CA,EAAE,EAAEA,EAAE;QACNC,KAAK,EAAEL,QAAA,EAAa,CAAC,MAAM,GAAGI,EAAE;KACjC,CAAC,CAAC;IACH,MAAME,MAAM,GAAGA,GAAA;QACb,KAAK,IAAIC,KAAK,GAAG,CAAC,EAAEA,KAAK,GAAGL,IAAI,CAACM,MAAM,EAAED,KAAK,GAAGA,KAAK,GAAG,CAAC,EAAE;YAC1D,MAAMF,KAAK,GAAGH,IAAI,CAACK,KAAK,CAAC,CAACF,KAAK;YAC/BA,KAAK,CAAC,CAAC,CAAC,CAACA,KAAK,CAAC,CAAC,CAAC,EAAE,GAAG,MAAM,CAAC;QAC/B;IACF,CAAC;IACD;QAAA,IAAAI,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAD,UAAA;QAAAD,KAAA,CAAAK,OAAA,GAEqBV,MAAM;QAAAW,gBAAA,EAAAF,KAAA,QAGnB,CAAAG,IAAA,IAAAC,yBAAA,EAACD,IAAI;YAACE,IAAI,EAAElB,IAAI;YAAAmB,QAAA,EACZC,GAA0C;gBAAA,IAAAC,KAAA,GAAAC,OAAA,IAAAC,KAAA,GAAAF,KAAA,CAAAX,UAAA;gBAAAK,gBAAA,EAAAQ,KAAA,QAEnCH,GAAG,CAACjB,KAAK,CAAC,CAAC,CAAC,EAAE;gBAAAqB,gBAAA,QAAAC,sBAAA,EAAAJ,KAAA,QADb,MAAM,GAAGD,GAAG,CAAClB,EAAE;gBAAA,OAAAmB,KAAA;YAAA;SAGxB,CACI,EANNtB,QAAA,EAAI,CAOP;QAAA,OAAAQ,IAAA;IAAA;AAIR,CAAC","names":["$splice0","$splice1","rows","map","id","label","update","index","length","_el$","_tmpl$","_el$2","firstChild","_el$3","nextSibling","_el$4","$$click","_$insert","$For","_$createComponent","each","children","row","_el$5","_tmpl$2","_el$6","_$effect","_$setAttribute"],"ignoreList":[],"sources":["dom-writes/partial-update.test.tsx"]}',
  dependencies: ["solid-js/web"],
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  kind: "function",
  scope: "module",
};
const $module1 = {
  id: "uhy6an7mvsn4:44:52",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Labels => (0, web_1.createComponent)($Labels, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBA2CuDA,QAAA,KAAAC,OAAA,IAAAC,yBAAA,EAACD,OAAO,KAAG,EAAVD,QAAA,EAAO,CAAG","names":["$splice0","$Labels","_$createComponent"],"ignoreList":[],"sources":["dom-writes/partial-update.test.tsx"]}',
  dependencies: ["solid-js/web"],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
// js-framework-benchmark's "partial update": every other row's label grows,
// and each label is a signal of its own. Writing one is a write to that row's
// text, and nothing else: no row is rebuilt, and no other row hears of it.
const Labels = cs.create($module0, [createSignal, For]);
it("a label written changes that label's text and nothing else", async () => {
  const { container } = render(
    await evaluate(() => cs.create($module1, [Labels])),
  );
  const written = watchWrites(container);
  await userEvent.click(screen.getByRole("button", { name: "update" }));
  assert.deepEqual(written(), [
    'text: "row 1" → "row 1 !!!"',
    'text: "row 3" → "row 3 !!!"',
  ]);
});
