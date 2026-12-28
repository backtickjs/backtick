import { jsx as _jsx } from "@backtickjs/jsx-solid/jsx-runtime";
import assert from "node:assert/strict";
import { it } from "node:test";
import { prelude } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "2tfg4326f54bc:8:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createSignal: require("solid-js").createSignal\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAOmB;IACRA,YAAA,EAAAC,OAAA,aAAAD;CAAA","names":["createSignal","require"],"ignoreList":[],"sources":["state/derived-prop.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "2tfg4326f54bc:14:9",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<span>`);\nexports.default = $splice0 => (() => {\n    var _el$ = _tmpl$();\n    (0, web_2.insert)(_el$, $splice0);\n    return _el$;\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBAaYA,QAAA;IAAA,IAAAC,IAAA,GAAAC,MAAA;IAAAC,gBAAA,EAAAF,IAAA,EAAOD,QAAA;IAAA,OAAAC,IAAA;AAAA,IAAa","names":["$splice0","_el$","_tmpl$","_$insert"],"ignoreList":[],"sources":["state/derived-prop.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_3 = {
  id: "2tfg4326f54bc:20:16",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><button>add`);\nexports.default = ($prelude0, $splice1) => {\n    const { createSignal } = $prelude0();\n    return () => {\n        const [count, setCount] = createSignal(0);\n        return (() => {\n            var _el$ = _tmpl$(), _el$2 = _el$.firstChild;\n            _el$2.$$click = () => setCount(count() + 1);\n            (0, web_3.insert)(_el$, () => $splice1(count), null);\n            return _el$;\n        })();\n    };\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAmBmB,CAAAA,SAAA,EAAAC,QAAA;;WAAA;QACjB,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGC,YAAY,CAAC,CAAC,CAAC;QACzC;YAAA,IAAAC,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA;YAAAD,KAAA,CAAAE,OAAA,GAEqB,MAAMN,QAAQ,CAACD,KAAK,EAAE,GAAG,CAAC,CAAC;YAAAQ,gBAAA,EAAAL,IAAA,QAC3CJ,QAAA,CAAAC,KAAA,CAA6C;YAAA,OAAAG,IAAA;QAAA;IAGpD,CAAC;CAAA;AAAAM,wBAAA","names":["$prelude0","$splice1","count","setCount","createSignal","_el$","_tmpl$","_el$2","firstChild","$$click","_$insert","_$delegateEvents"],"ignoreList":[],"sources":["state/derived-prop.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: ["count$2tfg4326f54bc$0"] },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_4 = {
  id: "2tfg4326f54bc:25:23",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $capture0 => "Count: " + $capture0();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAwB0BA,SAAA,aAAS,GAAGA,SAAK,EAAE","names":["$capture0"],"ignoreList":[],"sources":["state/derived-prop.test.tsx"]}',
  params: [{ kind: "capture", key: "count$2tfg4326f54bc$0" }],
  dependencies: [],
  scope: "module",
};
const $module_5 = {
  id: "2tfg4326f54bc:32:30",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Counter => (0, web_1.createComponent)($Counter, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBA+BiCA,QAAA,KAAAC,QAAA,IAAAC,yBAAA,EAACD,QAAQ,KAAG,EAAXD,QAAA,EAAQ,CAAG","names":["$splice0","$Counter","_$createComponent"],"ignoreList":[],"sources":["state/derived-prop.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const cs = prelude.cs;
// A server component drawing what it's handed.
async function Label({ text }) {
  return cs.create($module_2, [text]);
}
// A prop derived from a signal, handed to a server component drawn in the
// script that holds the signal. As in Solid, `"Count: " + count()` is read
// again each time the label is drawn, so it follows the count.
const Counter = cs.create($module_3, [
  $prelude_1,
  _jsx(Label, { text: cs.create($module_4, []) }),
]);
// `react-native-client/derived-prop.test.ts` is the same in React.
it("a prop derived from a signal follows it", async () => {
  render(await evaluate(() => cs.create($module_5, [Counter])));
  assert.ok(screen.getByText("Count: 0"));
  await userEvent.click(screen.getByText("add"));
  assert.ok(screen.getByText("Count: 1"));
});
