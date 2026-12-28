import { it } from "node:test";
import { prelude } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "1dvu9i79rhgp8:5:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createSignal: require("solid-js").createSignal\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAImB;IACRA,YAAA,EAAAC,OAAA,aAAAD;CAAA","names":["createSignal","require"],"ignoreList":[],"sources":["state/state-widening.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "1dvu9i79rhgp8:26:16",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<span>`);\nexports.default = ($prelude0, $splice1, $splice2) => {\n    const { createSignal } = $prelude0();\n    return () => {\n        const [flag, setFlag] = createSignal(true);\n        const [tone, setTone] = createSignal($splice1());\n        const [step, setStep] = createSignal(() => 0);\n        return (() => {\n            var _el$ = _tmpl$();\n            _el$.$$click = () => {\n                setFlag(false);\n                setTone($splice2());\n                setStep(() => () => 1);\n            };\n            (0, web_3.insert)(_el$, () => flag() + " " + tone() + " " + step()());\n            return _el$;\n        })();\n    };\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAyBmB,CAAAA,SAAA,EAAAC,QAAA,EAAAC,QAAA;;WAAA;QACjB,MAAM,CAACC,IAAI,EAAEC,OAAO,CAAC,GAAGC,YAAY,CAAC,IAAI,CAAC;QAC1C,MAAM,CAACC,IAAI,EAAEC,OAAO,CAAC,GAAGF,YAAY,CAACJ,QAAA,EAAY,CAAC;QAClD,MAAM,CAACO,IAAI,EAAEC,OAAO,CAAC,GAAGJ,YAAY,CAAe,MAAM,CAAC,CAAC;QAC3D;YAAA,IAAAK,IAAA,GAAAC,MAAA;YAAAD,IAAA,CAAAE,OAAA,GAEa;gBACPR,OAAO,CAAC,KAAK,CAAC;gBACdG,OAAO,CAACL,QAAA,EAAY,CAAC;gBACrBO,OAAO,CAAC,MAAM,MAAM,CAAC,CAAC;YACxB,CAAC;YAAAI,gBAAA,EAAAH,IAAA,QAEAP,IAAI,EAAE,GAAG,GAAG,GAAGG,IAAI,EAAE,GAAG,GAAG,GAAGE,IAAI,EAAE,EAAE;YAAA,OAAAE,IAAA;QAAA;IAG7C,CAAC;CAAA;AAAAI,wBAAA","names":["$prelude0","$splice1","$splice2","flag","setFlag","createSignal","tone","setTone","step","setStep","_el$","_tmpl$","$$click","_$insert","_$delegateEvents"],"ignoreList":[],"sources":["state/state-widening.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_3 = {
  id: "1dvu9i79rhgp8:44:35",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Widened => (0, web_1.createComponent)($Widened, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBA2CsCA,QAAA,KAAAC,QAAA,IAAAC,yBAAA,EAACD,QAAQ,KAAG,EAAXD,QAAA,EAAQ,CAAG","names":["$splice0","$Widened","_$createComponent"],"ignoreList":[],"sources":["state/state-widening.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const cs = prelude.cs;
// What a signal holds is the initial widened, so a second value of the same
// kind goes in after it. Each write is the assertion — every one is an error
// the moment `createSignal` reads its initial narrowly.
//
// A function is the one initial that does not widen on its own: what an arrow
// answers with widens only against a contextual type. Written out, the type
// argument is the contextual type — `createSignal<() => number>` holds a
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
const Widened = cs.create($module_2, [$prelude_1, Tone.Warm, Tone.Cool]);
it("Widened", async (t) => {
  await snapshotCase(t, "Widened", cs.create($module_3, [Widened]));
});
