import assert from "node:assert/strict";
import { it } from "node:test";
import { prelude } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { watchWrites } from "./writes.ts";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "1a7olhmvyqag3:9:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    For: require("solid-js").For,\n    createSignal: require("solid-js").createSignal\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAQmB;IACRA,GAAA,EAAAC,OAAA,aAAAD,GAAA;IAAKE,YAAA,EAAAD,OAAA,aAAAC;CAAA","names":["For","require","createSignal"],"ignoreList":[],"sources":["dom-writes/swap-rows.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "1a7olhmvyqag3:16:22",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nconst web_4 = require("solid-js/web");\nconst web_5 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><button>swap</button><table><tbody>`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<tr><td>`);\nexports.default = $prelude0 => {\n    const { createSignal, For } = $prelude0();\n    return () => {\n        const [ids, setIds] = createSignal([1, 2, 3, 4, 5]);\n        const swap = () => {\n            const held = ids();\n            setIds(held.with(1, held[3]).with(3, held[1]));\n        };\n        return (() => {\n            var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling, _el$4 = _el$3.firstChild;\n            _el$2.$$click = swap;\n            (0, web_4.insert)(_el$4, (0, web_5.createComponent)(For, {\n                get each() {\n                    return ids();\n                },\n                children: id => (() => {\n                    var _el$5 = _tmpl$2(), _el$6 = _el$5.firstChild;\n                    (0, web_3.setAttribute)(_el$5, "id", "row-" + id);\n                    (0, web_4.insert)(_el$6, "row " + id);\n                    return _el$5;\n                })()\n            }));\n            return _el$;\n        })();\n    };\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;;;kBAeyBA,SAAA;;WAAA;QACvB,MAAM,CAACC,GAAG,EAAEC,MAAM,CAAC,GAAGC,YAAY,CAAW,CAAC,CAAC,EAAE,CAAC,EAAE,CAAC,EAAE,CAAC,EAAE,CAAC,CAAC,CAAC;QAC7D,MAAMC,IAAI,GAAGA,GAAA;YACX,MAAMC,IAAI,GAAGJ,GAAG,EAAE;YAClBC,MAAM,CAACG,IAAI,CAACC,IAAI,CAAC,CAAC,EAAED,IAAI,CAAC,CAAC,CAAC,CAAC,CAACC,IAAI,CAAC,CAAC,EAAED,IAAI,CAAC,CAAC,CAAC,CAAC,CAAC;QAChD,CAAC;QACD;YAAA,IAAAE,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAD,UAAA;YAAAD,KAAA,CAAAK,OAAA,GAEqBV,IAAI;YAAAW,gBAAA,EAAAF,KAAA,EAAAG,yBAAA,EAGhBC,GAAG;gBAAA,IAACC,IAAIA;oBAAA,OAAEjB,GAAG,EAAE;gBAAA;gBAAAkB,QAAA,EACZC,EAAU;oBAAA,IAAAC,KAAA,GAAAC,OAAA,IAAAC,KAAA,GAAAF,KAAA,CAAAX,UAAA;oBAAAc,sBAAA,EAAAH,KAAA,QACF,MAAM,GAAGD,EAAE;oBAAAL,gBAAA,EAAAQ,KAAA,EACZ,MAAM,GAAGH,EAAE;oBAAA,OAAAC,KAAA;gBAAA;aAEnB;YAAA,OAAAd,IAAA;QAAA;IAMb,CAAC;CAAA;AAAAkB,wBAAA","names":["$prelude0","ids","setIds","createSignal","swap","held","with","_el$","_tmpl$","_el$2","firstChild","_el$3","nextSibling","_el$4","$$click","_$insert","_$createComponent","For","each","children","id","_el$5","_tmpl$2","_el$6","_$setAttribute","_$delegateEvents"],"ignoreList":[],"sources":["dom-writes/swap-rows.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_3 = {
  id: "1a7olhmvyqag3:41:52",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($SwappableRows => (0, web_1.createComponent)($SwappableRows, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAwCuDA,QAAA,KAAAC,cAAA,IAAAC,yBAAA,EAACD,cAAc,KAAG,EAAjBD,QAAA,EAAc,CAAG","names":["$splice0","$SwappableRows","_$createComponent"],"ignoreList":[],"sources":["dom-writes/swap-rows.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const cs = prelude.cs;
// js-framework-benchmark's "swap rows": the second row and the second-to-last
// change places. The rows between them stay where they are, so what moves is
// the two rows and nothing else.
const SwappableRows = cs.create($module_2, [$prelude_1]);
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
