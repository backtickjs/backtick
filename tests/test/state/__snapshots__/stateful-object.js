import { it } from "node:test";
import { prelude } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "2ymq6fi3cdxes:5:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createSignal: require("solid-js").createSignal\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAImB;IACRA,YAAA,EAAAC,OAAA,aAAAD;CAAA","names":["createSignal","require"],"ignoreList":[],"sources":["state/stateful-object.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "2ymq6fi3cdxes:13:16",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { createSignal } = $prelude0();\n    return initial => {\n        const [count, setCount] = createSignal(initial);\n        return {\n            get: () => count(),\n            add: n => {\n                setCount(count() + n);\n            }\n        };\n    };\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAYmBA,SAAA;;WAACC,OAAe;QACjC,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGC,YAAY,CAACH,OAAO,CAAC;QAC/C,OAAO;YACLI,GAAG,EAAEA,GAAA,GAAMH,KAAK,EAAE;YAClBI,GAAG,EAAGC,CAAS;gBACbJ,QAAQ,CAACD,KAAK,EAAE,GAAGK,CAAC,CAAC;YACvB;SACD;IACH,CAAC;CAAA","names":["$prelude0","initial","count","setCount","createSignal","get","add","n"],"ignoreList":[],"sources":["state/stateful-object.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "module",
};
const $module_3 = {
  id: "2ymq6fi3cdxes:23:23",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<button>`);\nexports.default = $splice0 => () => {\n    const c = $splice0()(10);\n    return (() => {\n        var _el$ = _tmpl$();\n        _el$.$$click = () => {\n            c.add(5);\n        };\n        (0, web_3.insert)(_el$, () => c.get());\n        return _el$;\n    })();\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAsB0BA,QAAA;IACxB,MAAMC,CAAC,GAAGD,QAAA,EAAQ,CAAC,EAAE,CAAC;IACtB;QAAA,IAAAE,IAAA,GAAAC,MAAA;QAAAD,IAAA,CAAAE,OAAA,GAEa;YACPH,CAAC,CAACI,GAAG,CAAC,CAAC,CAAC;QACV,CAAC;QAAAC,gBAAA,EAAAJ,IAAA,QAEAD,CAAC,CAACM,GAAG,EAAE;QAAA,OAAAL,IAAA;IAAA;AAGd,CAAC;AAAAM,wBAAA","names":["$splice0","c","_el$","_tmpl$","$$click","add","_$insert","get","_$delegateEvents"],"ignoreList":[],"sources":["state/stateful-object.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_4 = {
  id: "2ymq6fi3cdxes:37:42",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAoC6CA,QAAA,IAAAA,QAAA,EAAe,EAAE","names":["$splice0"],"ignoreList":[],"sources":["state/stateful-object.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const cs = prelude.cs;
// An object with storage of its own, made by a client function: a signal holds
// what it is, arrows are what may be done to it, and the object hands them over
// together. Reading is a value, so it stands in a children position; writing is
// an action, so it stands in a handler.
const counter = cs.create($module_2, [$prelude_1]);
const statefulObject = cs.create($module_3, [counter]);
it("statefulObject", async (t) => {
  await snapshotCase(
    t,
    "statefulObject",
    cs.create($module_4, [statefulObject]),
  );
});
