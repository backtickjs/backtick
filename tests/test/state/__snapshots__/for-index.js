import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import { userEvent } from "@testing-library/user-event";
import { snapshotCase } from "../snapshotCase.ts";
import { children, drawn, text } from "./dom.ts";
const $module_1 = {
  id: "2mk8yelqt0g8o:8:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    For: require("solid-js").For,\n    createSignal: require("solid-js").createSignal\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAOmB;IACRA,GAAA,EAAAC,OAAA,aAAAD,GAAA;IAAKE,YAAA,EAAAD,OAAA,aAAAC;CAAA","names":["For","require","createSignal"],"ignoreList":[],"sources":["state/for-index.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "2mk8yelqt0g8o:18:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nconst web_4 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><span>rotate</span><div>`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<span>`);\nexports.default = $prelude0 => {\n    const { createSignal, For } = $prelude0();\n    return () => {\n        const [names, setNames] = createSignal(["a", "b", "c"]);\n        const rotate = () => {\n            const held = names();\n            setNames([held[2], held[0], held[1]]);\n        };\n        return (() => {\n            var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling;\n            _el$2.$$click = rotate;\n            (0, web_3.insert)(_el$3, (0, web_4.createComponent)(For, {\n                get each() {\n                    return names();\n                },\n                children: (name, index) => (() => {\n                    var _el$4 = _tmpl$2();\n                    (0, web_3.insert)(_el$4, () => name + " at " + index());\n                    return _el$4;\n                })()\n            }));\n            return _el$;\n        })();\n    };\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;;kBAiBwBA,SAAA;;WAAA;QACtB,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGC,YAAY,CAAW,CAAC,GAAG,EAAE,GAAG,EAAE,GAAG,CAAC,CAAC;QACjE,MAAMC,MAAM,GAAGA,GAAA;YACb,MAAMC,IAAI,GAAGJ,KAAK,EAAE;YACpBC,QAAQ,CAAC,CAACG,IAAI,CAAC,CAAC,CAAC,EAAEA,IAAI,CAAC,CAAC,CAAC,EAAEA,IAAI,CAAC,CAAC,CAAC,CAAC,CAAC;QACvC,CAAC;QACD;YAAA,IAAAC,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA;YAAAH,KAAA,CAAAI,OAAA,GAEmBR,MAAM;YAAAS,gBAAA,EAAAH,KAAA,EAAAI,yBAAA,EAElBC,GAAG;gBAAA,IAACC,IAAIA;oBAAA,OAAEf,KAAK,EAAE;gBAAA;gBAAAgB,QAAA,EACfA,CAACC,IAAY,EAAEC,KAAmB;oBAAA,IAAAC,KAAA,GAAAC,OAAA;oBAAAR,gBAAA,EAAAO,KAAA,QAC1BF,IAAI,GAAG,MAAM,GAAGC,KAAK,EAAE;oBAAA,OAAAC,KAAA;gBAAA;aAC/B;YAAA,OAAAd,IAAA;QAAA;IAKX,CAAC;CAAA;AAAAgB,wBAAA","names":["$prelude0","names","setNames","createSignal","rotate","held","_el$","_tmpl$","_el$2","firstChild","_el$3","nextSibling","$$click","_$insert","_$createComponent","For","each","children","name","index","_el$4","_tmpl$2","_$delegateEvents"],"ignoreList":[],"sources":["state/for-index.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_3 = {
  id: "2mk8yelqt0g8o:40:29",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($RotatingRows => (0, web_1.createComponent)($RotatingRows, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAuCgCA,QAAA,KAAAC,aAAA,IAAAC,yBAAA,EAACD,aAAa,KAAG,EAAhBD,QAAA,EAAa,CAAG","names":["$splice0","$RotatingRows","_$createComponent"],"ignoreList":[],"sources":["state/for-index.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_4 = {
  id: "2mk8yelqt0g8o:62:40",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($RotatingRows => (0, web_1.createComponent)($RotatingRows, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBA6D2CA,QAAA,KAAAC,aAAA,IAAAC,yBAAA,EAACD,aAAa,KAAG,EAAhBD,QAAA,EAAa,CAAG","names":["$splice0","$RotatingRows","_$createComponent"],"ignoreList":[],"sources":["state/for-index.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const cs = prelude.cs;
// A list whose drawing reads where a member sits as well as what it is.
//
// The index is storage, not a number: a rotation moves every member without
// changing any of them, so a row keeps the node it had and only what read
// `index` runs again. Reading it eagerly — the number at the moment the row was
// drawn — leaves all three stale.
const RotatingRows = cs.create($module_2, [$prelude_1]);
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
