import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { userEvent } from "@testing-library/user-event";
import { snapshotCase } from "../snapshotCase.ts";
import { children, drawn, text } from "./dom.ts";
const $module_1 = {
  id: "2wwkd4efuettz:8:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAOiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["state/for-index.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "2wwkd4efuettz:16:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nconst web_4 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><span>rotate</span><div>`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<span>`);\nexports.default = ($splice0, $splice1) => () => {\n    const [names, setNames] = $splice0().createSignal(["a", "b", "c"]);\n    const rotate = () => {\n        const held = names();\n        setNames([held[2], held[0], held[1]]);\n    };\n    return (() => {\n        var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling;\n        _el$2.$$click = rotate;\n        (0, web_4.insert)(_el$3, () => ($Solid => (0, web_3.createComponent)($Solid.For, {\n            get each() {\n                return names();\n            },\n            children: (name, index) => (() => {\n                var _el$4 = _tmpl$2();\n                (0, web_4.insert)(_el$4, () => name + " at " + index());\n                return _el$4;\n            })()\n        }))($splice1()));\n        return _el$;\n    })();\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;;kBAewB,CAAAA,QAAA,EAAAC,QAAA;IACtB,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGH,QAAA,EAAM,CAACI,YAAY,CAAW,CAAC,GAAG,EAAE,GAAG,EAAE,GAAG,CAAC,CAAC;IACxE,MAAMC,MAAM,GAAGA,GAAA;QACb,MAAMC,IAAI,GAAGJ,KAAK,EAAE;QACpBC,QAAQ,CAAC,CAACG,IAAI,CAAC,CAAC,CAAC,EAAEA,IAAI,CAAC,CAAC,CAAC,EAAEA,IAAI,CAAC,CAAC,CAAC,CAAC,CAAC;IACvC,CAAC;IACD;QAAA,IAAAC,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA;QAAAH,KAAA,CAAAI,OAAA,GAEmBR,MAAM;QAAAS,gBAAA,EAAAH,KAAA,QAEnB,CAAAI,MAAA,IAAAC,yBAAA,EAACD,MAAM,CAACE,GAAG;YAAA,IAACC,IAAIA;gBAAA,OAAEhB,KAAK,EAAE;YAAA;YAAAiB,QAAA,EACtBA,CAACC,IAAY,EAAEC,KAAmB;gBAAA,IAAAC,KAAA,GAAAC,OAAA;gBAAAT,gBAAA,EAAAQ,KAAA,QAC1BF,IAAI,GAAG,MAAM,GAAGC,KAAK,EAAE;gBAAA,OAAAC,KAAA;YAAA;SAC/B,CACU,EAJZrB,QAAA,EAAM,CAKT;QAAA,OAAAM,IAAA;IAAA;AAGN,CAAC;AAAAiB,wBAAA","names":["$splice0","$splice1","names","setNames","createSignal","rotate","held","_el$","_tmpl$","_el$2","firstChild","_el$3","nextSibling","$$click","_$insert","$Solid","_$createComponent","For","each","children","name","index","_el$4","_tmpl$2","_$delegateEvents"],"ignoreList":[],"sources":["state/for-index.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_3 = {
  id: "2wwkd4efuettz:38:29",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($RotatingRows => (0, web_1.createComponent)($RotatingRows, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAqCgCA,QAAA,KAAAC,aAAA,IAAAC,yBAAA,EAACD,aAAa,KAAG,EAAhBD,QAAA,EAAa,CAAG","names":["$splice0","$RotatingRows","_$createComponent"],"ignoreList":[],"sources":["state/for-index.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_4 = {
  id: "2wwkd4efuettz:60:40",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($RotatingRows => (0, web_1.createComponent)($RotatingRows, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBA2D2CA,QAAA,KAAAC,aAAA,IAAAC,yBAAA,EAACD,aAAa,KAAG,EAAhBD,QAAA,EAAa,CAAG","names":["$splice0","$RotatingRows","_$createComponent"],"ignoreList":[],"sources":["state/for-index.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const Solid = cs.create($module_1, []);
// A list whose drawing reads where a member sits as well as what it is.
//
// The index is storage, not a number: a rotation moves every member without
// changing any of them, so a row keeps the node it had and only what read
// `index` runs again. Reading it eagerly — the number at the moment the row was
// drawn — leaves all three stale.
const RotatingRows = cs.create($module_2, [Solid, Solid]);
describe("local state", () => {
  it("a moved row keeps its node and reads its new index", async () => {
    const view = await drawn(cs.create($module_3, [RotatingRows]));
    const [rotate, list] = children(view);
    assert.ok(rotate !== undefined && list !== undefined);
    assert.deepEqual([...list.children].map(text), [
      "a at 0",
      "b at 1",
      "c at 2",
    ]);
    const held = [...list.children][0];
    await userEvent.click(rotate);
    // Nothing about a member changed, so every row is the node it was — and
    // the index each one draws is the position it now sits at.
    assert.deepEqual([...list.children].map(text), [
      "c at 0",
      "a at 1",
      "b at 2",
    ]);
    assert.equal(list.children[1], held);
  });
});
it("RotatingRows", async (t) => {
  await snapshotCase(t, "RotatingRows", cs.create($module_4, [RotatingRows]));
});
