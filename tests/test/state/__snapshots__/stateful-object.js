import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "3lv8hiiiks11m:5:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAIiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["state/stateful-object.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "3lv8hiiiks11m:11:16",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => initial => {\n    const [count, setCount] = $splice0().createSignal(initial);\n    return {\n        get: () => count(),\n        add: n => {\n            setCount(count() + n);\n        }\n    };\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAUmBA,QAAA,IAACC,OAAe;IACjC,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGH,QAAA,EAAM,CAACI,YAAY,CAACH,OAAO,CAAC;IACtD,OAAO;QACLI,GAAG,EAAEA,GAAA,GAAMH,KAAK,EAAE;QAClBI,GAAG,EAAGC,CAAS;YACbJ,QAAQ,CAACD,KAAK,EAAE,GAAGK,CAAC,CAAC;QACvB;KACD;AACH,CAAC","names":["$splice0","initial","count","setCount","createSignal","get","add","n"],"ignoreList":[],"sources":["state/stateful-object.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "module",
};
const $module_3 = {
  id: "3lv8hiiiks11m:21:23",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<button>`);\nexports.default = $splice0 => () => {\n    const c = $splice0()(10);\n    return (() => {\n        var _el$ = _tmpl$();\n        _el$.$$click = () => {\n            c.add(5);\n        };\n        (0, web_3.insert)(_el$, () => c.get());\n        return _el$;\n    })();\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAoB0BA,QAAA;IACxB,MAAMC,CAAC,GAAGD,QAAA,EAAQ,CAAC,EAAE,CAAC;IACtB;QAAA,IAAAE,IAAA,GAAAC,MAAA;QAAAD,IAAA,CAAAE,OAAA,GAEa;YACPH,CAAC,CAACI,GAAG,CAAC,CAAC,CAAC;QACV,CAAC;QAAAC,gBAAA,EAAAJ,IAAA,QAEAD,CAAC,CAACM,GAAG,EAAE;QAAA,OAAAL,IAAA;IAAA;AAGd,CAAC;AAAAM,wBAAA","names":["$splice0","c","_el$","_tmpl$","$$click","add","_$insert","get","_$delegateEvents"],"ignoreList":[],"sources":["state/stateful-object.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_4 = {
  id: "3lv8hiiiks11m:35:42",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAkC6CA,QAAA,IAAAA,QAAA,EAAe,EAAE","names":["$splice0"],"ignoreList":[],"sources":["state/stateful-object.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const Solid = cs.create($module_1, []);
// An object with storage of its own, made by a client function: a signal holds
// what it is, arrows are what may be done to it, and the object hands them over
// together. Reading is a value, so it stands in a children position; writing is
// an action, so it stands in a handler.
const counter = cs.create($module_2, [Solid]);
const statefulObject = cs.create($module_3, [counter]);
it("statefulObject", async (t) => {
  await snapshotCase(
    t,
    "statefulObject",
    cs.create($module_4, [statefulObject]),
  );
});
