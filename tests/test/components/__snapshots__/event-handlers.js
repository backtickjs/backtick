import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "1xwvl4l2pn86t:5:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAIiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["components/event-handlers.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "1xwvl4l2pn86t:13:22",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<form><textarea></textarea><input><button>`);\nexports.default = $splice0 => () => {\n    const [said, setSaid] = $splice0().createSignal("");\n    return (() => {\n        var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling, _el$4 = _el$3.nextSibling;\n        _el$.addEventListener("submit", event => {\n            event.preventDefault();\n            setSaid(event.type + " " + event.cancelable);\n        });\n        _el$2.$$input = event => setSaid(event.currentTarget.value);\n        _el$3.$$input = event => setSaid(event.currentTarget.value);\n        _el$4.$$click = event => setSaid(event.clientX + " " + event.currentTarget.tagName);\n        (0, web_3.insert)(_el$4, said);\n        return _el$;\n    })();\n};\n(0, web_2.delegateEvents)(["input", "click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAYyBA,QAAA;IACvB,MAAM,CAACC,IAAI,EAAEC,OAAO,CAAC,GAAGF,QAAA,EAAM,CAACG,YAAY,CAAC,EAAE,CAAC;IAE/C;QAAA,IAAAC,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAC,WAAA;QAAAL,IAAA,CAAAO,gBAAA,WAEeC,KAAK;YACdA,KAAK,CAACC,cAAc,EAAE;YACtBX,OAAO,CAACU,KAAK,CAACE,IAAI,GAAG,GAAG,GAAGF,KAAK,CAACG,UAAU,CAAC;QAC9C,CAAC;QAAAT,KAAA,CAAAU,OAAA,GAEmBJ,KAAK,IAAKV,OAAO,CAACU,KAAK,CAACK,aAAa,CAACC,KAAK,CAAC;QAAAV,KAAA,CAAAQ,OAAA,GAC/CJ,KAAK,IAAKV,OAAO,CAACU,KAAK,CAACK,aAAa,CAACC,KAAK,CAAC;QAAAR,KAAA,CAAAS,OAAA,GAEjDP,KAAK,IACbV,OAAO,CAACU,KAAK,CAACQ,OAAO,GAAG,GAAG,GAAGR,KAAK,CAACK,aAAa,CAACI,OAAO,CAC3D;QAAAC,gBAAA,EAAAZ,KAAA,EAECT,IAAI;QAAA,OAAAG,IAAA;IAAA;AAIb,CAAC;AAAAmB,wBAAA","names":["$splice0","said","setSaid","createSignal","_el$","_tmpl$","_el$2","firstChild","_el$3","nextSibling","_el$4","addEventListener","event","preventDefault","type","cancelable","$$input","currentTarget","value","$$click","clientX","tagName","_$insert","_$delegateEvents"],"ignoreList":[],"sources":["components/event-handlers.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_3 = {
  id: "1xwvl4l2pn86t:37:41",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAoC4CA,QAAA,IAAAA,QAAA,EAAc,EAAE","names":["$splice0"],"ignoreList":[],"sources":["components/event-handlers.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const Solid = cs.create($module_1, []);
// A handler is handed what the DOM hands it, and which event that is comes
// from the DOM: `click` is a `PointerEvent`, `input` an `InputEvent`.
//
// `currentTarget` is the element the handler is on rather than the DOM's
// opaque `EventTarget`, which is what makes reading a field's value sayable —
// the DOM expects a cast there, and this language has none.
const eventHandlers = cs.create($module_2, [Solid]);
it("eventHandlers", async (t) => {
  await snapshotCase(t, "eventHandlers", cs.create($module_3, [eventHandlers]));
});
