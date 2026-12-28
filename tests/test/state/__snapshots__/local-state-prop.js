import { jsx as _jsx } from "@backtickjs/jsx-solid/jsx-runtime";
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import { userEvent } from "@testing-library/user-event";
import { snapshotCase } from "../snapshotCase.ts";
import { children, drawn, fontSize } from "./dom.ts";
const $module_1 = {
  id: "2yrpy0as5jbiq:10:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createSignal: require("solid-js").createSignal\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBASmB;IACRA,YAAA,EAAAC,OAAA,aAAAD;CAAA","names":["createSignal","require"],"ignoreList":[],"sources":["state/local-state-prop.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "2yrpy0as5jbiq:19:2",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nconst web_4 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<span>press`);\nexports.default = ($splice0, $splice1, $splice2) => (() => {\n    var _el$ = _tmpl$();\n    _el$.$$click = () => {\n        $splice1()[1]($splice2()[0]() + 1);\n    };\n    (0, web_4.effect)(_$p => (0, web_3.style)(_el$, "font-size: " + $splice0()[0]() + "px", _$p));\n    return _el$;\n})();\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;;kBAkBK,CAAAA,QAAA,EAAAC,QAAA,EAAAC,QAAA;IAAA,IAAAC,IAAA,GAAAC,MAAA;IAAAD,IAAA,CAAAE,OAAA,GAGU;QACPJ,QAAA,EAAK,CAAC,CAAC,CAAC,CAACC,QAAA,EAAK,CAAC,CAAC,CAAC,EAAE,GAAG,CAAC,CAAC;IAC1B,CAAC;IAAAI,gBAAA,EAAAC,GAAA,IAAAC,eAAA,EAAAL,IAAA,EAHM,aAAa,GAAGH,QAAA,EAAK,CAAC,CAAC,CAAC,EAAE,GAAG,IAAI,EAAAO,GAAA;IAAA,OAAAJ,IAAA;AAAA,IAO3C;AAAAM,wBAAA","names":["$splice0","$splice1","$splice2","_el$","_tmpl$","$$click","_$effect","_$p","_$style","_$delegateEvents"],"ignoreList":[],"sources":["state/local-state-prop.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_3 = {
  id: "2yrpy0as5jbiq:30:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div>`);\nexports.default = ($prelude0, $splice1, $splice2) => {\n    const { createSignal } = $prelude0();\n    return () => {\n        const size = createSignal(16);\n        return (() => {\n            var _el$ = _tmpl$();\n            (0, web_2.insert)(_el$, () => $splice1(size), null);\n            (0, web_2.insert)(_el$, () => $splice2(size), null);\n            return _el$;\n        })();\n    };\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBA6BwB,CAAAA,SAAA,EAAAC,QAAA,EAAAC,QAAA;;WAAA;QACtB,MAAMC,IAAI,GAAGC,YAAY,CAAC,EAAE,CAAC;QAC7B;YAAA,IAAAC,IAAA,GAAAC,MAAA;YAAAC,gBAAA,EAAAF,IAAA,QAEKJ,QAAA,CAAAE,IAAA,CAAsC;YAAAI,gBAAA,EAAAF,IAAA,QACtCH,QAAA,CAAAC,IAAA,CAAsC;YAAA,OAAAE,IAAA;QAAA;IAG7C,CAAC;CAAA","names":["$prelude0","$splice1","$splice2","size","createSignal","_el$","_tmpl$","_$insert"],"ignoreList":[],"sources":["state/local-state-prop.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: ["size$2yrpy0as5jbiq$0"] },
    { kind: "splice", bindings: ["size$2yrpy0as5jbiq$0"] },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_4 = {
  id: "2yrpy0as5jbiq:34:31",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $capture0 => $capture0;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAiCkCA,SAAA,IAAAA,SAAI","names":["$capture0"],"ignoreList":[],"sources":["state/local-state-prop.test.tsx"]}',
  params: [{ kind: "capture", key: "size$2yrpy0as5jbiq$0" }],
  dependencies: [],
  scope: "module",
};
const $module_5 = {
  id: "2yrpy0as5jbiq:35:31",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $capture0 => $capture0;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAkCkCA,SAAA,IAAAA,SAAI","names":["$capture0"],"ignoreList":[],"sources":["state/local-state-prop.test.tsx"]}',
  params: [{ kind: "capture", key: "size$2yrpy0as5jbiq$0" }],
  dependencies: [],
  scope: "module",
};
const $module_6 = {
  id: "2yrpy0as5jbiq:42:29",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($SharingPanel => (0, web_1.createComponent)($SharingPanel, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAyCgCA,QAAA,KAAAC,aAAA,IAAAC,yBAAA,EAACD,aAAa,KAAG,EAAhBD,QAAA,EAAa,CAAG","names":["$splice0","$SharingPanel","_$createComponent"],"ignoreList":[],"sources":["state/local-state-prop.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_7 = {
  id: "2yrpy0as5jbiq:56:40",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($SharingPanel => (0, web_1.createComponent)($SharingPanel, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAuD2CA,QAAA,KAAAC,aAAA,IAAAC,yBAAA,EAACD,aAAa,KAAG,EAAhBD,QAAA,EAAa,CAAG","names":["$splice0","$SharingPanel","_$createComponent"],"ignoreList":[],"sources":["state/local-state-prop.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const cs = prelude.cs;
// A signal crossing a component boundary: declared once by the script that
// draws the pair, handed to each child as a prop, so both read one storage. The
// signal is an ordinary client value — the prop takes it the way it takes any other —
// which is what makes a write through either child reach the same storage.
const SharedCounter = async ({ size }) =>
  cs.create($module_2, [size, size, size]);
const SharingPanel = cs.create($module_3, [
  $prelude_1,
  _jsx(SharedCounter, { size: cs.create($module_4, []) }),
  _jsx(SharedCounter, { size: cs.create($module_5, []) }),
]);
describe("local state", () => {
  it("a signal passed as a prop is one storage, shared by both children", async () => {
    const view = await drawn(cs.create($module_6, [SharingPanel]));
    const [first, second] = children(view);
    assert.ok(first !== undefined && second !== undefined);
    assert.equal(fontSize(first), 16);
    assert.equal(fontSize(second), 16);
    // The parent declared the signal and handed it to both, so a write through
    // one child's handle moves the other's display too.
    await userEvent.click(first);
    assert.equal(fontSize(first), 17);
    assert.equal(fontSize(second), 17);
  });
});
it("SharingPanel", async (t) => {
  await snapshotCase(t, "SharingPanel", cs.create($module_7, [SharingPanel]));
});
