import { jsx as _jsx } from "@backtickjs/jsx-solid/jsx-runtime";
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
const createSignal = {
  "@backtickjs": "ClientImport",
  name: "createSignal",
  from: "solid-js",
  version: "1.9.14",
};
import { userEvent } from "@testing-library/user-event";
import { snapshotCase } from "../snapshotCase.ts";
import { children, drawn, fontSize } from "./dom.ts";
const $module0 = {
  id: "37u58e4tpb2os:16:2",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nconst web_4 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<span>press`);\nexports.default = ($splice0, $splice1, $splice2) => (() => {\n    var _el$ = _tmpl$();\n    _el$.$$click = () => {\n        $splice1()[1]($splice2()[0]() + 1);\n    };\n    (0, web_4.effect)(_$p => (0, web_3.style)(_el$, "font-size: " + $splice0()[0]() + "px", _$p));\n    return _el$;\n})();\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;;kBAeK,CAAAA,QAAA,EAAAC,QAAA,EAAAC,QAAA;IAAA,IAAAC,IAAA,GAAAC,MAAA;IAAAD,IAAA,CAAAE,OAAA,GAGU;QACPJ,QAAA,EAAK,CAAC,CAAC,CAAC,CAACC,QAAA,EAAK,CAAC,CAAC,CAAC,EAAE,GAAG,CAAC,CAAC;IAC1B,CAAC;IAAAI,gBAAA,EAAAC,GAAA,IAAAC,eAAA,EAAAL,IAAA,EAHM,aAAa,GAAGH,QAAA,EAAK,CAAC,CAAC,CAAC,EAAE,GAAG,IAAI,EAAAO,GAAA;IAAA,OAAAJ,IAAA;AAAA,IAO3C","names":["$splice0","$splice1","$splice2","_el$","_tmpl$","$$click","_$effect","_$p","_$style"],"ignoreList":[],"sources":["state/local-state-prop.test.tsx"]}',
  dependencies: ["solid-js/web"],
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  kind: "expression",
  scope: "function",
};
const $module1 = {
  id: "37u58e4tpb2os:27:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div>`);\nexports.default = ($splice0, $splice1, $splice2) => () => {\n    const size = $splice0()(16);\n    return (() => {\n        var _el$ = _tmpl$();\n        (0, web_2.insert)(_el$, () => $splice1(size), null);\n        (0, web_2.insert)(_el$, () => $splice2(size), null);\n        return _el$;\n    })();\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBA0BwB,CAAAA,QAAA,EAAAC,QAAA,EAAAC,QAAA;IACtB,MAAMC,IAAI,GAAGH,QAAA,EAAa,CAAC,EAAE,CAAC;IAC9B;QAAA,IAAAI,IAAA,GAAAC,MAAA;QAAAC,gBAAA,EAAAF,IAAA,QAEKH,QAAA,CAAAE,IAAA,CAAsC;QAAAG,gBAAA,EAAAF,IAAA,QACtCF,QAAA,CAAAC,IAAA,CAAsC;QAAA,OAAAC,IAAA;IAAA;AAG7C,CAAC","names":["$splice0","$splice1","$splice2","size","_el$","_tmpl$","_$insert"],"ignoreList":[],"sources":["state/local-state-prop.test.tsx"]}',
  dependencies: ["solid-js/web"],
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: ["size$37u58e4tpb2os$0"] },
    { kind: "splice", bindings: ["size$37u58e4tpb2os$0"] },
  ],
  kind: "function",
  scope: "module",
};
const $module2 = {
  id: "37u58e4tpb2os:31:31",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $capture0 => $capture0;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA8BkCA,SAAA,IAAAA,SAAI","names":["$capture0"],"ignoreList":[],"sources":["state/local-state-prop.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "capture", key: "size$37u58e4tpb2os$0" }],
  kind: "expression",
  scope: "module",
};
const $module3 = {
  id: "37u58e4tpb2os:32:31",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $capture0 => $capture0;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA+BkCA,SAAA,IAAAA,SAAI","names":["$capture0"],"ignoreList":[],"sources":["state/local-state-prop.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "capture", key: "size$37u58e4tpb2os$0" }],
  kind: "expression",
  scope: "module",
};
const $module4 = {
  id: "37u58e4tpb2os:39:29",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($SharingPanel => (0, web_1.createComponent)($SharingPanel, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAsCgCA,QAAA,KAAAC,aAAA,IAAAC,yBAAA,EAACD,aAAa,KAAG,EAAhBD,QAAA,EAAa,CAAG","names":["$splice0","$SharingPanel","_$createComponent"],"ignoreList":[],"sources":["state/local-state-prop.test.tsx"]}',
  dependencies: ["solid-js/web"],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
const $module5 = {
  id: "37u58e4tpb2os:53:40",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($SharingPanel => (0, web_1.createComponent)($SharingPanel, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAoD2CA,QAAA,KAAAC,aAAA,IAAAC,yBAAA,EAACD,aAAa,KAAG,EAAhBD,QAAA,EAAa,CAAG","names":["$splice0","$SharingPanel","_$createComponent"],"ignoreList":[],"sources":["state/local-state-prop.test.tsx"]}',
  dependencies: ["solid-js/web"],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
// A signal crossing a component boundary: declared once by the script that
// draws the pair, handed to each child as a prop, so both read one storage. The
// signal is an ordinary client value — the prop takes it the way it takes any other —
// which is what makes a write through either child reach the same storage.
const SharedCounter = async ({ size }) =>
  cs.create($module0, [size, size, size]);
const SharingPanel = cs.create($module1, [
  createSignal,
  _jsx(SharedCounter, { size: cs.create($module2, []) }),
  _jsx(SharedCounter, { size: cs.create($module3, []) }),
]);
describe("local state", () => {
  it("a signal passed as a prop is one storage, shared by both children", async () => {
    const view = await drawn(cs.create($module4, [SharingPanel]));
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
  await snapshotCase(t, "SharingPanel", cs.create($module5, [SharingPanel]));
});
