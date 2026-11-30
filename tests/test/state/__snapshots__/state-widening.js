import { jsx as _jsx } from "@backtickjs/jsx-solid/jsx-runtime";
import { it } from "node:test";
import { cs } from "@backtickjs/core";
const createSignal = {
  "@backtickjs": "ClientImport",
  name: "createSignal",
  from: "solid-js",
  version: "1.9.14",
};
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "36lg6uzxzefir:24:9",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<span>`);\nexports.default = ($splice0, $splice1, $splice2, $splice3, $splice4) => (() => {\n    const [flag, setFlag] = $splice0()(true);\n    const [tone, setTone] = $splice1()($splice2());\n    const [step, setStep] = $splice3()(() => 0);\n    return (() => {\n        var _el$ = _tmpl$();\n        _el$.$$click = () => {\n            setFlag(false);\n            setTone($splice4());\n            setStep(() => () => 1);\n        };\n        (0, web_3.insert)(_el$, () => flag() + " " + tone() + " " + step()());\n        return _el$;\n    })();\n})();\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAuBY,CAAAA,QAAA,EAAAC,QAAA,EAAAC,QAAA,EAAAC,QAAA,EAAAC,QAAA,MAAC;IACT,MAAM,CAACC,IAAI,EAAEC,OAAO,CAAC,GAAGN,QAAA,EAAa,CAAC,IAAI,CAAC;IAC3C,MAAM,CAACO,IAAI,EAAEC,OAAO,CAAC,GAAGP,QAAA,EAAa,CAACC,QAAA,EAAY,CAAC;IACnD,MAAM,CAACO,IAAI,EAAEC,OAAO,CAAC,GAAGP,QAAA,EAAa,CAAe,MAAM,CAAC,CAAC;IAC5D;QAAA,IAAAQ,IAAA,GAAAC,MAAA;QAAAD,IAAA,CAAAE,OAAA,GAEa;YACPP,OAAO,CAAC,KAAK,CAAC;YACdE,OAAO,CAACJ,QAAA,EAAY,CAAC;YACrBM,OAAO,CAAC,MAAM,MAAM,CAAC,CAAC;QACxB,CAAC;QAAAI,gBAAA,EAAAH,IAAA,QAEAN,IAAI,EAAE,GAAG,GAAG,GAAGE,IAAI,EAAE,GAAG,GAAG,GAAGE,IAAI,EAAE,EAAE;QAAA,OAAAE,IAAA;IAAA;AAG7C,CAAC,GAAG","names":["$splice0","$splice1","$splice2","$splice3","$splice4","flag","setFlag","tone","setTone","step","setStep","_el$","_tmpl$","$$click","_$insert"],"ignoreList":[],"sources":["state/state-widening.test.tsx"]}',
  dependencies: ["solid-js/web"],
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  kind: "expression",
  scope: "function",
};
// What a signal holds is the initial widened, so a second value of the same
// kind goes in after it. Each write is the assertion — every one is an error
// the moment `$createSignal` reads its initial narrowly.
//
// A function is the one initial that does not widen on its own: what an arrow
// answers with widens only against a contextual type. Written out, the type
// argument is the contextual type — `$createSignal<() => number>` holds a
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
async function Widened() {
  return cs.create($module0, [
    createSignal,
    createSignal,
    Tone.Warm,
    createSignal,
    Tone.Cool,
  ]);
}
it("Widened", async (t) => {
  await snapshotCase(t, "Widened", _jsx(Widened, {}));
});
