import assert from "node:assert/strict";
import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { watchWrites } from "./writes.ts";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "3hze2ljddj2i0:9:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAQiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["dom-writes/swap-rows.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "3hze2ljddj2i0:14:22",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nconst web_4 = require("solid-js/web");\nconst web_5 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><button>swap</button><table><tbody>`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<tr><td>`);\nexports.default = ($splice0, $splice1) => () => {\n    const [ids, setIds] = $splice0().createSignal([1, 2, 3, 4, 5]);\n    const swap = () => {\n        const held = ids();\n        setIds(held.with(1, held[3]).with(3, held[1]));\n    };\n    return (() => {\n        var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling, _el$4 = _el$3.firstChild;\n        _el$2.$$click = swap;\n        (0, web_5.insert)(_el$4, () => ($Solid => (0, web_4.createComponent)($Solid.For, {\n            get each() {\n                return ids();\n            },\n            children: id => (() => {\n                var _el$5 = _tmpl$2(), _el$6 = _el$5.firstChild;\n                (0, web_3.setAttribute)(_el$5, "id", "row-" + id);\n                (0, web_5.insert)(_el$6, "row " + id);\n                return _el$5;\n            })()\n        }))($splice1()));\n        return _el$;\n    })();\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;;;kBAayB,CAAAA,QAAA,EAAAC,QAAA;IACvB,MAAM,CAACC,GAAG,EAAEC,MAAM,CAAC,GAAGH,QAAA,EAAM,CAACI,YAAY,CAAW,CAAC,CAAC,EAAE,CAAC,EAAE,CAAC,EAAE,CAAC,EAAE,CAAC,CAAC,CAAC;IACpE,MAAMC,IAAI,GAAGA,GAAA;QACX,MAAMC,IAAI,GAAGJ,GAAG,EAAE;QAClBC,MAAM,CAACG,IAAI,CAACC,IAAI,CAAC,CAAC,EAAED,IAAI,CAAC,CAAC,CAAC,CAAC,CAACC,IAAI,CAAC,CAAC,EAAED,IAAI,CAAC,CAAC,CAAC,CAAC,CAAC;IAChD,CAAC;IACD;QAAA,IAAAE,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAD,UAAA;QAAAD,KAAA,CAAAK,OAAA,GAEqBV,IAAI;QAAAW,gBAAA,EAAAF,KAAA,QAGjB,CAAAG,MAAA,IAAAC,yBAAA,EAACD,MAAM,CAACE,GAAG;YAAA,IAACC,IAAIA;gBAAA,OAAElB,GAAG,EAAE;YAAA;YAAAmB,QAAA,EACnBC,EAAU;gBAAA,IAAAC,KAAA,GAAAC,OAAA,IAAAC,KAAA,GAAAF,KAAA,CAAAZ,UAAA;gBAAAe,sBAAA,EAAAH,KAAA,QACF,MAAM,GAAGD,EAAE;gBAAAN,gBAAA,EAAAS,KAAA,EACZ,MAAM,GAAGH,EAAE;gBAAA,OAAAC,KAAA;YAAA;SAEnB,CACU,EANZtB,QAAA,EAAM,CAOT;QAAA,OAAAO,IAAA;IAAA;AAIR,CAAC;AAAAmB,wBAAA","names":["$splice0","$splice1","ids","setIds","createSignal","swap","held","with","_el$","_tmpl$","_el$2","firstChild","_el$3","nextSibling","_el$4","$$click","_$insert","$Solid","_$createComponent","For","each","children","id","_el$5","_tmpl$2","_el$6","_$setAttribute","_$delegateEvents"],"ignoreList":[],"sources":["dom-writes/swap-rows.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_3 = {
  id: "3hze2ljddj2i0:39:52",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($SwappableRows => (0, web_1.createComponent)($SwappableRows, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAsCuDA,QAAA,KAAAC,cAAA,IAAAC,yBAAA,EAACD,cAAc,KAAG,EAAjBD,QAAA,EAAc,CAAG","names":["$splice0","$SwappableRows","_$createComponent"],"ignoreList":[],"sources":["dom-writes/swap-rows.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const Solid = cs.create($module_1, []);
// js-framework-benchmark's "swap rows": the second row and the second-to-last
// change places. The rows between them stay where they are, so what moves is
// the two rows and nothing else.
const SwappableRows = cs.create($module_2, [Solid, Solid]);
it("a swap moves the two rows it swapped", async () => {
  const { container } = render(
    await evaluate(() => cs.create($module_3, [SwappableRows])),
  );
  const written = watchWrites(container);
  await userEvent.click(screen.getByRole("button", { name: "swap" }));
  // Each move is the row leaving where it was and arriving where it goes.
  assert.deepEqual(written(), [
    "tbody − tr#row-4",
    "tbody + tr#row-4 before tr#row-3",
    "tbody − tr#row-2",
    "tbody + tr#row-2 before tr#row-5",
  ]);
});
