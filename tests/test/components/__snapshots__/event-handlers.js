import { it } from "node:test";
import { prelude } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "2uxa5y742lpbf:5:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createSignal: require("solid-js").createSignal\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAImB;IACRA,YAAA,EAAAC,OAAA,aAAAD;CAAA","names":["createSignal","require"],"ignoreList":[],"sources":["components/event-handlers.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "2uxa5y742lpbf:15:22",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<form><textarea></textarea><input><button>`);\nexports.default = $prelude0 => {\n    const { createSignal } = $prelude0();\n    return () => {\n        const [said, setSaid] = createSignal("");\n        return (() => {\n            var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling, _el$4 = _el$3.nextSibling;\n            _el$.addEventListener("submit", event => {\n                event.preventDefault();\n                setSaid(event.type + " " + event.cancelable);\n            });\n            _el$2.$$input = event => setSaid(event.currentTarget.value);\n            _el$3.$$input = event => setSaid(event.currentTarget.value);\n            _el$4.$$click = event => setSaid(event.clientX + " " + event.currentTarget.tagName);\n            (0, web_3.insert)(_el$4, said);\n            return _el$;\n        })();\n    };\n};\n(0, web_2.delegateEvents)(["input", "click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAcyBA,SAAA;;WAAA;QACvB,MAAM,CAACC,IAAI,EAAEC,OAAO,CAAC,GAAGC,YAAY,CAAC,EAAE,CAAC;QAExC;YAAA,IAAAC,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAC,WAAA;YAAAL,IAAA,CAAAO,gBAAA,WAEeC,KAAK;gBACdA,KAAK,CAACC,cAAc,EAAE;gBACtBX,OAAO,CAACU,KAAK,CAACE,IAAI,GAAG,GAAG,GAAGF,KAAK,CAACG,UAAU,CAAC;YAC9C,CAAC;YAAAT,KAAA,CAAAU,OAAA,GAEmBJ,KAAK,IAAKV,OAAO,CAACU,KAAK,CAACK,aAAa,CAACC,KAAK,CAAC;YAAAV,KAAA,CAAAQ,OAAA,GAC/CJ,KAAK,IAAKV,OAAO,CAACU,KAAK,CAACK,aAAa,CAACC,KAAK,CAAC;YAAAR,KAAA,CAAAS,OAAA,GAEjDP,KAAK,IACbV,OAAO,CAACU,KAAK,CAACQ,OAAO,GAAG,GAAG,GAAGR,KAAK,CAACK,aAAa,CAACI,OAAO,CAC3D;YAAAC,gBAAA,EAAAZ,KAAA,EAECT,IAAI;YAAA,OAAAG,IAAA;QAAA;IAIb,CAAC;CAAA;AAAAmB,wBAAA","names":["$prelude0","said","setSaid","createSignal","_el$","_tmpl$","_el$2","firstChild","_el$3","nextSibling","_el$4","addEventListener","event","preventDefault","type","cancelable","$$input","currentTarget","value","$$click","clientX","tagName","_$insert","_$delegateEvents"],"ignoreList":[],"sources":["components/event-handlers.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_3 = {
  id: "2uxa5y742lpbf:39:41",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAsC4CA,QAAA,IAAAA,QAAA,EAAc,EAAE","names":["$splice0"],"ignoreList":[],"sources":["components/event-handlers.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const cs = prelude.cs;
// A handler is handed what the DOM hands it, and which event that is comes
// from the DOM: `click` is a `PointerEvent`, `input` an `InputEvent`.
//
// `currentTarget` is the element the handler is on rather than the DOM's
// opaque `EventTarget`, which is what makes reading a field's value sayable —
// the DOM expects a cast there, and this language has none.
const eventHandlers = cs.create($module_2, [$prelude_1]);
it("eventHandlers", async (t) => {
  await snapshotCase(t, "eventHandlers", cs.create($module_3, [eventHandlers]));
});
