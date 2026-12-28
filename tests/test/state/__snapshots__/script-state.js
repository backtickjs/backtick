import { jsx as _jsx } from "@backtickjs/jsx-solid/jsx-runtime";
import { it } from "node:test";
import { prelude } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "1751sgfojvuwi:5:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createSignal: require("solid-js").createSignal\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAImB;IACRA,YAAA,EAAAC,OAAA,aAAAD;CAAA","names":["createSignal","require"],"ignoreList":[],"sources":["state/script-state.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "1751sgfojvuwi:14:16",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { createSignal } = $prelude0();\n    return label => {\n        return {\n            label: createSignal(label)\n        };\n    };\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAamBA,SAAA;;WAACC,KAAa;QAC7B,OAAO;YAAEA,KAAK,EAAEC,YAAY,CAACD,KAAK;SAAG;IACvC,CAAC;CAAA","names":["$prelude0","label","createSignal"],"ignoreList":[],"sources":["state/script-state.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_3 = {
  id: "1751sgfojvuwi:18:9",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<span style=font-size:16px>`);\nexports.default = ($splice0, $splice1) => (() => {\n    var _el$ = _tmpl$();\n    _el$.$$click = () => {\n        const row = $splice0()("one");\n        row.label[1](row.label[0]() + " !!!");\n    };\n    (0, web_3.insert)(_el$, () => $splice1()("one").label[0]());\n    return _el$;\n})();\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAiBY,CAAAA,QAAA,EAAAC,QAAA;IAAA,IAAAC,IAAA,GAAAC,MAAA;IAAAD,IAAA,CAAAE,OAAA,GAGG;QACP,MAAMC,GAAG,GAAGL,QAAA,EAAM,CAAC,KAAK,CAAC;QACzBK,GAAG,CAACC,KAAK,CAAC,CAAC,CAAC,CAACD,GAAG,CAACC,KAAK,CAAC,CAAC,CAAC,EAAE,GAAG,MAAM,CAAC;IACvC,CAAC;IAAAC,gBAAA,EAAAL,IAAA,QAEAD,QAAA,EAAM,CAAC,KAAK,CAAC,CAACK,KAAK,CAAC,CAAC,CAAC,EAAE;IAAA,OAAAJ,IAAA;AAAA,IAE5B;AAAAM,wBAAA","names":["$splice0","$splice1","_el$","_tmpl$","$$click","row","label","_$insert","_$delegateEvents"],"ignoreList":[],"sources":["state/script-state.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const cs = prelude.cs;
// Storage a script declares for itself, rather than one a component owns and
// splices in. `createSignal(...)` is an ordinary call of an imported value, and
// the signal is what the call answers with: each time it is evaluated there is
// another signal, which is what lets a script build a row that carries its own.
async function ScriptRows() {
  const build = cs.create($module_2, [$prelude_1]);
  return cs.create($module_3, [build, build]);
}
it("ScriptRows", async (t) => {
  await snapshotCase(t, "ScriptRows", _jsx(ScriptRows, {}));
});
