import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "37kcato6mbc4o:5:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAIiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["state/state-widening.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "37kcato6mbc4o:24:16",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<span>`);\nexports.default = ($splice0, $splice1, $splice2, $splice3, $splice4) => () => {\n    const [flag, setFlag] = $splice0().createSignal(true);\n    const [tone, setTone] = $splice1().createSignal($splice2());\n    const [step, setStep] = $splice3().createSignal(() => 0);\n    return (() => {\n        var _el$ = _tmpl$();\n        _el$.$$click = () => {\n            setFlag(false);\n            setTone($splice4());\n            setStep(() => () => 1);\n        };\n        (0, web_3.insert)(_el$, () => flag() + " " + tone() + " " + step()());\n        return _el$;\n    })();\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAuBmB,CAAAA,QAAA,EAAAC,QAAA,EAAAC,QAAA,EAAAC,QAAA,EAAAC,QAAA;IACjB,MAAM,CAACC,IAAI,EAAEC,OAAO,CAAC,GAAGN,QAAA,EAAM,CAACO,YAAY,CAAC,IAAI,CAAC;IACjD,MAAM,CAACC,IAAI,EAAEC,OAAO,CAAC,GAAGR,QAAA,EAAM,CAACM,YAAY,CAACL,QAAA,EAAY,CAAC;IACzD,MAAM,CAACQ,IAAI,EAAEC,OAAO,CAAC,GAAGR,QAAA,EAAM,CAACI,YAAY,CAAe,MAAM,CAAC,CAAC;IAClE;QAAA,IAAAK,IAAA,GAAAC,MAAA;QAAAD,IAAA,CAAAE,OAAA,GAEa;YACPR,OAAO,CAAC,KAAK,CAAC;YACdG,OAAO,CAACL,QAAA,EAAY,CAAC;YACrBO,OAAO,CAAC,MAAM,MAAM,CAAC,CAAC;QACxB,CAAC;QAAAI,gBAAA,EAAAH,IAAA,QAEAP,IAAI,EAAE,GAAG,GAAG,GAAGG,IAAI,EAAE,GAAG,GAAG,GAAGE,IAAI,EAAE,EAAE;QAAA,OAAAE,IAAA;IAAA;AAG7C,CAAC;AAAAI,wBAAA","names":["$splice0","$splice1","$splice2","$splice3","$splice4","flag","setFlag","createSignal","tone","setTone","step","setStep","_el$","_tmpl$","$$click","_$insert","_$delegateEvents"],"ignoreList":[],"sources":["state/state-widening.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_3 = {
  id: "37kcato6mbc4o:42:35",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Widened => (0, web_1.createComponent)($Widened, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAyCsCA,QAAA,KAAAC,QAAA,IAAAC,yBAAA,EAACD,QAAQ,KAAG,EAAXD,QAAA,EAAQ,CAAG","names":["$splice0","$Widened","_$createComponent"],"ignoreList":[],"sources":["state/state-widening.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const Solid = cs.create($module_1, []);
// What a signal holds is the initial widened, so a second value of the same
// kind goes in after it. Each write is the assertion — every one is an error
// the moment `$Solid.createSignal` reads its initial narrowly.
//
// A function is the one initial that does not widen on its own: what an arrow
// answers with widens only against a contextual type. Written out, the type
// argument is the contextual type — `$Solid.createSignal<() => number>` holds a
// function answering with any number rather than only the one it was built
// from. Solid's setter calls a function it is handed, so storing one wraps it.
//
// `Stepper` covers a number, and `Swatch` a numeric enum handed to a function
// typed as it.
var Tone;
(function (Tone) {
  Tone["Warm"] = "warm";
  Tone["Cool"] = "cool";
})(Tone || (Tone = {}));
const Widened = cs.create($module_2, [
  Solid,
  Solid,
  Tone.Warm,
  Solid,
  Tone.Cool,
]);
it("Widened", async (t) => {
  await snapshotCase(t, "Widened", cs.create($module_3, [Widened]));
});
