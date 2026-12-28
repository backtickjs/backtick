import { jsx as _jsx } from "@backtickjs/jsx-solid/jsx-runtime";
import assert from "node:assert/strict";
import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "337bwvlwibhxt:8:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAOiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["state/section-state.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "337bwvlwibhxt:14:22",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<button>`);\nexports.default = $splice0 => () => {\n    const [count, setCount] = $splice0().createSignal(0);\n    return (() => {\n        var _el$ = _tmpl$();\n        _el$.$$click = () => setCount(count() + 1);\n        (0, web_3.insert)(_el$, () => "child " + count());\n        return _el$;\n    })();\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAayBA,QAAA;IACvB,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGF,QAAA,EAAM,CAACG,YAAY,CAAC,CAAC,CAAC;IAChD;QAAA,IAAAC,IAAA,GAAAC,MAAA;QAAAD,IAAA,CAAAE,OAAA,GACmB,MAAMJ,QAAQ,CAACD,KAAK,EAAE,GAAG,CAAC,CAAC;QAAAM,gBAAA,EAAAH,IAAA,QAAG,QAAQ,GAAGH,KAAK,EAAE;QAAA,OAAAG,IAAA;IAAA;AAErE,CAAC;AAAAI,wBAAA","names":["$splice0","count","setCount","createSignal","_el$","_tmpl$","$$click","_$insert","_$delegateEvents"],"ignoreList":[],"sources":["state/section-state.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_3 = {
  id: "337bwvlwibhxt:22:9",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<section><h2>`);\nexports.default = ($splice0, $splice1) => (() => {\n    var _el$ = _tmpl$(), _el$2 = _el$.firstChild;\n    (0, web_3.insert)(_el$2, $splice0);\n    (0, web_3.insert)(_el$, () => ($CounterButton => (0, web_2.createComponent)($CounterButton, {}))($splice1()), null);\n    return _el$;\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAqBY,CAAAA,QAAA,EAAAC,QAAA;IAAA,IAAAC,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA;IAAAC,gBAAA,EAAAF,KAAA,EAEDJ,QAAA;IAAAM,gBAAA,EAAAJ,IAAA,QACL,CAAAK,cAAA,IAAAC,yBAAA,EAACD,cAAc,KAAG,EAAjBN,QAAA,EAAc,CACjB;IAAA,OAAAC,IAAA;AAAA,IACD","names":["$splice0","$splice1","_el$","_tmpl$","_el$2","firstChild","_$insert","$CounterButton","_$createComponent"],"ignoreList":[],"sources":["state/section-state.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_4 = {
  id: "337bwvlwibhxt:30:15",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><button>`);\nexports.default = ($splice0, $splice1) => () => {\n    const [count, setCount] = $splice0().createSignal(0);\n    return (() => {\n        var _el$ = _tmpl$(), _el$2 = _el$.firstChild;\n        _el$2.$$click = () => setCount(count() + 1);\n        (0, web_3.insert)(_el$2, () => "parent " + count());\n        (0, web_3.insert)(_el$, () => $splice1(count), null);\n        return _el$;\n    })();\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBA6BkB,CAAAA,QAAA,EAAAC,QAAA;IAChB,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGH,QAAA,EAAM,CAACI,YAAY,CAAC,CAAC,CAAC;IAChD;QAAA,IAAAC,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA;QAAAD,KAAA,CAAAE,OAAA,GAEqB,MAAMN,QAAQ,CAACD,KAAK,EAAE,GAAG,CAAC,CAAC;QAAAQ,gBAAA,EAAAH,KAAA,QACzC,SAAS,GAAGL,KAAK,EAAE;QAAAQ,gBAAA,EAAAL,IAAA,QAErBJ,QAAA,CAAAC,KAAA,CAAiD;QAAA,OAAAG,IAAA;IAAA;AAGxD,CAAC;AAAAM,wBAAA","names":["$splice0","$splice1","count","setCount","createSignal","_el$","_tmpl$","_el$2","firstChild","$$click","_$insert","_$delegateEvents"],"ignoreList":[],"sources":["state/section-state.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: ["count$337bwvlwibhxt$2"] },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_5 = {
  id: "337bwvlwibhxt:37:26",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $capture0 => "Section " + $capture0();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAoC6BA,SAAA,cAAU,GAAGA,SAAK,EAAE","names":["$capture0"],"ignoreList":[],"sources":["state/section-state.test.tsx"]}',
  params: [{ kind: "capture", key: "count$337bwvlwibhxt$2" }],
  dependencies: [],
  scope: "module",
};
const $module_6 = {
  id: "337bwvlwibhxt:43:30",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Parent => (0, web_1.createComponent)($Parent, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBA0CiCA,QAAA,KAAAC,OAAA,IAAAC,yBAAA,EAACD,OAAO,KAAG,EAAVD,QAAA,EAAO,CAAG","names":["$splice0","$Parent","_$createComponent"],"ignoreList":[],"sources":["state/section-state.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const Solid = cs.create($module_1, []);
// A server component handed its parent's state, drawing a client component
// with state of its own: the title follows the parent, and the child keeps
// its count. `react-native-client/section-state.test.ts` is the same in
// React.
const CounterButton = cs.create($module_2, [Solid]);
async function Section({ title }) {
  return cs.create($module_3, [title, CounterButton]);
}
const Parent = cs.create($module_4, [
  Solid,
  _jsx(Section, { title: cs.create($module_5, []) }),
]);
it("a server component's client child keeps its state", async () => {
  render(await evaluate(() => cs.create($module_6, [Parent])));
  await userEvent.click(screen.getByText("child 0"));
  await userEvent.click(screen.getByText("parent 0"));
  assert.ok(screen.getByText("parent 1"));
  assert.ok(screen.getByText("Section 1"));
  assert.ok(screen.getByText("child 1"));
});
