import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { evaluate } from "../evaluate.ts";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "jgby0dvgoo8x:9:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createRoot: require("solid-js").createRoot,\n    createSignal: require("solid-js").createSignal\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAQmB;IACRA,UAAA,EAAAC,OAAA,aAAAD,UAAA;IAAYE,YAAA,EAAAD,OAAA,aAAAC;CAAA","names":["createRoot","require","createSignal"],"ignoreList":[],"sources":["once/shared.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "jgby0dvgoo8x:16:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { createSignal } = $prelude0();\n    return createSignal(0);\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAeiBA,SAAA;;WAAAC,YAAY,CAAC,CAAC,CAAC;CAAA","names":["$prelude0","createSignal"],"ignoreList":[],"sources":["once/shared.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "module",
};
const $module_3 = {
  id: "jgby0dvgoo8x:18:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<span>`);\nexports.default = $splice0 => () => (() => {\n    var _el$ = _tmpl$();\n    (0, web_2.insert)(_el$, () => "count " + $splice0()[0]());\n    return _el$;\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBAiBiBA,QAAA;IAAA,IAAAC,IAAA,GAAAC,MAAA;IAAAC,gBAAA,EAAAF,IAAA,QAAa,QAAQ,GAAGD,QAAA,EAAM,CAAC,CAAC,CAAC,EAAE;IAAA,OAAAC,IAAA;AAAA,IAAQ","names":["$splice0","_el$","_tmpl$","_$insert"],"ignoreList":[],"sources":["once/shared.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_4 = {
  id: "jgby0dvgoo8x:19:13",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<button>bump`);\nexports.default = ($splice0, $splice1) => () => (() => {\n    var _el$ = _tmpl$();\n    _el$.$$click = () => $splice0()[1]($splice1()[0]() + 1);\n    return _el$;\n})();\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBAkBgB,CAAAA,QAAA,EAAAC,QAAA;IAAA,IAAAC,IAAA,GAAAC,MAAA;IAAAD,IAAA,CAAAE,OAAA,GACG,MAAMJ,QAAA,EAAM,CAAC,CAAC,CAAC,CAACC,QAAA,EAAM,CAAC,CAAC,CAAC,EAAE,GAAG,CAAC,CAAC;IAAA,OAAAC,IAAA;AAAA,IAClD;AAAAG,wBAAA","names":["$splice0","$splice1","_el$","_tmpl$","$$click","_$delegateEvents"],"ignoreList":[],"sources":["once/shared.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_5 = {
  id: "jgby0dvgoo8x:23:15",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div>`);\nexports.default = ($splice0, $splice1, $splice2) => (() => {\n    var _el$ = _tmpl$();\n    (0, web_3.insert)(_el$, () => ($Shown => (0, web_2.createComponent)($Shown, {}))($splice0()), null);\n    (0, web_3.insert)(_el$, () => ($Shown => (0, web_2.createComponent)($Shown, {}))($splice1()), null);\n    (0, web_3.insert)(_el$, () => ($Bump => (0, web_2.createComponent)($Bump, {}))($splice2()), null);\n    return _el$;\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAsBkB,CAAAA,QAAA,EAAAC,QAAA,EAAAC,QAAA;IAAA,IAAAC,IAAA,GAAAC,MAAA;IAAAC,gBAAA,EAAAF,IAAA,QAEd,CAAAG,MAAA,IAAAC,yBAAA,EAACD,MAAM,KAAG,EAATN,QAAA,EAAM,CACP;IAAAK,gBAAA,EAAAF,IAAA,SAAAG,MAAA,IAAAC,yBAAA,EAACD,MAAM,KAAG,EAATL,QAAA,EAAM,CACP;IAAAI,gBAAA,EAAAF,IAAA,SAAAK,KAAA,IAAAD,yBAAA,EAACC,KAAK,KAAG,EAARN,QAAA,EAAK,CACR;IAAA,OAAAC,IAAA;AAAA,IACD","names":["$splice0","$splice1","$splice2","_el$","_tmpl$","_$insert","$Shown","_$createComponent","$Bump"],"ignoreList":[],"sources":["once/shared.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_6 = {
  id: "jgby0dvgoo8x:34:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($prelude0, $splice1, $splice2) => {\n    const { createRoot } = $prelude0();\n    return createRoot(() => {\n        const pair = [$splice1(), $splice2()];\n        return pair[0] === pair[1];\n    });\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAiCwB,CAAAA,SAAA,EAAAC,QAAA,EAAAC,QAAA;;WAAAC,UAAU,CAAC;QAC3B,MAAMC,IAAI,GAAG,CAACH,QAAA,EAAM,EAAEC,QAAA,EAAM,CAAC;QAC7B,OAAOE,IAAI,CAAC,CAAC,CAAC,KAAKA,IAAI,CAAC,CAAC,CAAC;IAC5B,CAAC,CAAC;CAAA","names":["$prelude0","$splice1","$splice2","createRoot","pair"],"ignoreList":[],"sources":["once/shared.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
const cs = prelude.cs;
// A script is one value for the bundle, made at its top: every read is that
// value, as a module-level `const` is in plain TypeScript. A signal made once
// is one signal, which every component reading it shares.
const count = cs.create($module_2, [$prelude_1]);
const Shown = cs.create($module_3, [count]);
const Bump = cs.create($module_4, [count, count]);
const shared = cs.create($module_5, [Shown, Shown, Bump]);
describe("a script", () => {
  it("is one value at every read", async () => {
    assert.equal(
      await evaluate(cs.create($module_6, [$prelude_1, count, count])),
      true,
    );
  });
  it("is shared by every component that reads it", async () => {
    render(await evaluate(() => shared));
    await userEvent.click(screen.getByRole("button"));
    assert.deepEqual(
      screen.getAllByText(/count/).map((node) => node.textContent),
      ["count 1", "count 1"],
    );
  });
});
it("shared", async (t) => {
  await snapshotCase(t, "shared", shared);
});
