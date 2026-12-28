import { jsx as _jsx } from "@backtickjs/jsx-solid/jsx-runtime";
import assert from "node:assert/strict";
import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "38bro6law8fkh:7:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAMiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["state/prop-read-twice.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "38bro6law8fkh:15:9",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<p>`);\nexports.default = ($splice0, $splice1) => (() => {\n    var _el$ = _tmpl$();\n    (0, web_2.insert)(_el$, () => $splice0() === $splice1() ? "same" : "different");\n    return _el$;\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAcY,CAAAA,QAAA,EAAAC,QAAA;IAAA,IAAAC,IAAA,GAAAC,MAAA;IAAAC,gBAAA,EAAAF,IAAA,QAAIF,QAAA,EAAM,KAAKC,QAAA,EAAM,GAAG,MAAM,GAAG,WAAW;IAAA,OAAAC,IAAA;AAAA,IAAK","names":["$splice0","$splice1","_el$","_tmpl$","_$insert"],"ignoreList":[],"sources":["state/prop-read-twice.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_3 = {
  id: "38bro6law8fkh:18:15",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div>`);\nexports.default = ($splice0, $splice1) => () => {\n    const [count] = $splice0().createSignal(0);\n    return (() => {\n        var _el$ = _tmpl$();\n        (0, web_2.insert)(_el$, () => $splice1(count));\n        return _el$;\n    })();\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBAiBkB,CAAAA,QAAA,EAAAC,QAAA;IAChB,MAAM,CAACC,KAAK,CAAC,GAAGF,QAAA,EAAM,CAACG,YAAY,CAAC,CAAC,CAAC;IACtC;QAAA,IAAAC,IAAA,GAAAC,MAAA;QAAAC,gBAAA,EAAAF,IAAA,QAAaH,QAAA,CAAAC,KAAA,CAAiD;QAAA,OAAAE,IAAA;IAAA;AAChE,CAAC","names":["$splice0","$splice1","count","createSignal","_el$","_tmpl$","_$insert"],"ignoreList":[],"sources":["state/prop-read-twice.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: ["count$38bro6law8fkh$0"] },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_4 = {
  id: "38bro6law8fkh:20:34",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $capture0 => ({\n    count: $capture0()\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAmBqCA,SAAA,KAAC;IAAEC,KAAK,EAAED,SAAK;CAAI,CAAC","names":["$capture0","count"],"ignoreList":[],"sources":["state/prop-read-twice.test.tsx"]}',
  params: [{ kind: "capture", key: "count$38bro6law8fkh$0" }],
  dependencies: [],
  scope: "module",
};
const $module_5 = {
  id: "38bro6law8fkh:24:30",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Parent => (0, web_1.createComponent)($Parent, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAuBiCA,QAAA,KAAAC,OAAA,IAAAC,yBAAA,EAACD,OAAO,KAAG,EAAVD,QAAA,EAAO,CAAG","names":["$splice0","$Parent","_$createComponent"],"ignoreList":[],"sources":["state/prop-read-twice.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const Solid = cs.create($module_1, []);
// A prop built from the parent's signal, read twice by the server component
// it's handed to. In Solid, a prop is a getter, so each read runs its
// expression again and builds a new object.
// `react-native-client/prop-read-twice.test.ts` is the same in React, where a
// prop is a value.
async function Compare({ value }) {
  return cs.create($module_2, [value, value]);
}
const Parent = cs.create($module_3, [
  Solid,
  _jsx(Compare, { value: cs.create($module_4, []) }),
]);
it("a prop read twice is evaluated twice", async () => {
  render(await evaluate(() => cs.create($module_5, [Parent])));
  assert.ok(screen.getByText("different"));
});
