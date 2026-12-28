import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import { userEvent } from "@testing-library/user-event";
import { snapshotCase } from "../snapshotCase.ts";
import { children, drawn, fontSize } from "./dom.ts";
const $module_1 = {
  id: "28l9jlj60bql7:8:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createSignal: require("solid-js").createSignal\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAOmB;IACRA,YAAA,EAAAC,OAAA,aAAAD;CAAA","names":["createSignal","require"],"ignoreList":[],"sources":["state/local-state-instances.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "28l9jlj60bql7:14:19",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nconst web_4 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<span>press`);\nexports.default = $prelude0 => {\n    const { createSignal } = $prelude0();\n    return () => {\n        const [size, setSize] = createSignal(16);\n        return (() => {\n            var _el$ = _tmpl$();\n            _el$.$$click = () => {\n                setSize(size() + 1);\n            };\n            (0, web_4.effect)(_$p => (0, web_3.style)(_el$, "font-size: " + size() + "px", _$p));\n            return _el$;\n        })();\n    };\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;;kBAasBA,SAAA;;WAAA;QACpB,MAAM,CAACC,IAAI,EAAEC,OAAO,CAAC,GAAGC,YAAY,CAAC,EAAE,CAAC;QACxC;YAAA,IAAAC,IAAA,GAAAC,MAAA;YAAAD,IAAA,CAAAE,OAAA,GAGa;gBACPJ,OAAO,CAACD,IAAI,EAAE,GAAG,CAAC,CAAC;YACrB,CAAC;YAAAM,gBAAA,EAAAC,GAAA,IAAAC,eAAA,EAAAL,IAAA,EAHM,aAAa,GAAGH,IAAI,EAAE,GAAG,IAAI,EAAAO,GAAA;YAAA,OAAAJ,IAAA;QAAA;IAQ1C,CAAC;CAAA;AAAAM,wBAAA","names":["$prelude0","size","setSize","createSignal","_el$","_tmpl$","$$click","_$effect","_$p","_$style","_$delegateEvents"],"ignoreList":[],"sources":["state/local-state-instances.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_3 = {
  id: "28l9jlj60bql7:28:18",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div>`);\nexports.default = ($splice0, $splice1) => (() => {\n    var _el$ = _tmpl$();\n    (0, web_3.insert)(_el$, () => ($OwnCounter => (0, web_2.createComponent)($OwnCounter, {}))($splice0()), null);\n    (0, web_3.insert)(_el$, () => ($OwnCounter => (0, web_2.createComponent)($OwnCounter, {}))($splice1()), null);\n    return _el$;\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBA2BqB,CAAAA,QAAA,EAAAC,QAAA;IAAA,IAAAC,IAAA,GAAAC,MAAA;IAAAC,gBAAA,EAAAF,IAAA,QAEjB,CAAAG,WAAA,IAAAC,yBAAA,EAACD,WAAW,KAAG,EAAdL,QAAA,EAAW,CACZ;IAAAI,gBAAA,EAAAF,IAAA,SAAAG,WAAA,IAAAC,yBAAA,EAACD,WAAW,KAAG,EAAdJ,QAAA,EAAW,CACd;IAAA,OAAAC,IAAA;AAAA,IACD","names":["$splice0","$splice1","_el$","_tmpl$","_$insert","$OwnCounter","_$createComponent"],"ignoreList":[],"sources":["state/local-state-instances.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const cs = prelude.cs;
// State belongs to the component that declares it: two `<$OwnCounter />` are
// two calls of one component, and each declares a signal of its own.
const OwnCounter = cs.create($module_2, [$prelude_1]);
const instances = cs.create($module_3, [OwnCounter, OwnCounter]);
describe("local state", () => {
  it("two invocations of one component hold independent signals", async () => {
    const view = await drawn(instances);
    const [first, second] = children(view);
    assert.ok(first !== undefined && second !== undefined);
    assert.equal(fontSize(first), 16);
    assert.equal(fontSize(second), 16);
    await userEvent.click(first);
    assert.equal(fontSize(first), 17);
    assert.equal(fontSize(second), 16);
  });
});
it("instances", async (t) => {
  await snapshotCase(t, "instances", instances);
});
