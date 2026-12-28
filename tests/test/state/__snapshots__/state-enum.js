import { it } from "node:test";
import { prelude } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "34bbnuqdrreve:6:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createSignal: require("solid-js").createSignal\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAKmB;IACRA,YAAA,EAAAC,OAAA,aAAAD;CAAA","names":["createSignal","require"],"ignoreList":[],"sources":["state/state-enum.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "34bbnuqdrreve:22:48",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => c => {\n    return c === $splice0() ? "blue" : "red";\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAqBmDA,QAAA,IAACC,CAAQ;IAC1D,OAAOA,CAAC,KAAKD,QAAA,EAAa,GAAG,MAAM,GAAG,KAAK;AAC7C,CAAC","names":["$splice0","c"],"ignoreList":[],"sources":["state/state-enum.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "module",
};
const $module_3 = {
  id: "34bbnuqdrreve:26:15",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<span>`);\nexports.default = ($prelude0, $splice1, $splice2, $splice3) => {\n    const { createSignal } = $prelude0();\n    return () => {\n        const [held, setHeld] = createSignal($splice1());\n        return (() => {\n            var _el$ = _tmpl$();\n            _el$.$$click = () => setHeld($splice2());\n            (0, web_3.insert)(_el$, () => $splice3()(held()));\n            return _el$;\n        })();\n    };\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAyBkB,CAAAA,SAAA,EAAAC,QAAA,EAAAC,QAAA,EAAAC,QAAA;;WAAA;QAChB,MAAM,CAACC,IAAI,EAAEC,OAAO,CAAC,GAAGC,YAAY,CAACL,QAAA,EAAY,CAAC;QAClD;YAAA,IAAAM,IAAA,GAAAC,MAAA;YAAAD,IAAA,CAAAE,OAAA,GACiB,MAAMJ,OAAO,CAACH,QAAA,EAAa,CAAC;YAAAQ,gBAAA,EAAAH,IAAA,QAAGJ,QAAA,EAAU,CAACC,IAAI,EAAE,CAAC;YAAA,OAAAG,IAAA;QAAA;IAEpE,CAAC;CAAA;AAAAI,wBAAA","names":["$prelude0","$splice1","$splice2","$splice3","held","setHeld","createSignal","_el$","_tmpl$","$$click","_$insert","_$delegateEvents"],"ignoreList":[],"sources":["state/state-enum.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_4 = {
  id: "34bbnuqdrreve:34:34",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Swatch => (0, web_1.createComponent)($Swatch, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAiCqCA,QAAA,KAAAC,OAAA,IAAAC,yBAAA,EAACD,OAAO,KAAG,EAAVD,QAAA,EAAO,CAAG","names":["$splice0","$Swatch","_$createComponent"],"ignoreList":[],"sources":["state/state-enum.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const cs = prelude.cs;
// A signal holding an enum, handed to a function whose parameter is that enum.
//
// The member is spliced as itself and the signal holds `Color` rather than
// `Color.Red`, so the other member is a value it takes. What a splice hands
// over keeps the width the host gave it: `cs.splice` reads it back unbound, and
// the binding it lands in decides the width the way TypeScript decides every
// other one — a member to its enum, as a `let` would.
var Color;
(function (Color) {
  Color[(Color["Red"] = 0)] = "Red";
  Color[(Color["Blue"] = 1)] = "Blue";
})(Color || (Color = {}));
const colorName = cs.create($module_2, [Color.Blue]);
const Swatch = cs.create($module_3, [
  $prelude_1,
  Color.Red,
  Color.Blue,
  colorName,
]);
it("Swatch", async (t) => {
  await snapshotCase(t, "Swatch", cs.create($module_4, [Swatch]));
});
