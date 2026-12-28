import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { evaluate } from "../evaluate.ts";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "1mvwm543il5d8:9:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAQiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["once/shared.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "1mvwm543il5d8:14:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0().createSignal(0);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAaiBA,QAAA,IAAAA,QAAA,EAAM,CAACC,YAAY,CAAC,CAAC,CAAC","names":["$splice0","createSignal"],"ignoreList":[],"sources":["once/shared.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "module",
};
const $module_3 = {
  id: "1mvwm543il5d8:16:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<span>`);\nexports.default = $splice0 => () => (() => {\n    var _el$ = _tmpl$();\n    (0, web_2.insert)(_el$, () => "count " + $splice0()[0]());\n    return _el$;\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBAeiBA,QAAA;IAAA,IAAAC,IAAA,GAAAC,MAAA;IAAAC,gBAAA,EAAAF,IAAA,QAAa,QAAQ,GAAGD,QAAA,EAAM,CAAC,CAAC,CAAC,EAAE;IAAA,OAAAC,IAAA;AAAA,IAAQ","names":["$splice0","_el$","_tmpl$","_$insert"],"ignoreList":[],"sources":["once/shared.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_4 = {
  id: "1mvwm543il5d8:17:13",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<button>bump`);\nexports.default = ($splice0, $splice1) => () => (() => {\n    var _el$ = _tmpl$();\n    _el$.$$click = () => $splice0()[1]($splice1()[0]() + 1);\n    return _el$;\n})();\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBAgBgB,CAAAA,QAAA,EAAAC,QAAA;IAAA,IAAAC,IAAA,GAAAC,MAAA;IAAAD,IAAA,CAAAE,OAAA,GACG,MAAMJ,QAAA,EAAM,CAAC,CAAC,CAAC,CAACC,QAAA,EAAM,CAAC,CAAC,CAAC,EAAE,GAAG,CAAC,CAAC;IAAA,OAAAC,IAAA;AAAA,IAClD;AAAAG,wBAAA","names":["$splice0","$splice1","_el$","_tmpl$","$$click","_$delegateEvents"],"ignoreList":[],"sources":["once/shared.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_5 = {
  id: "1mvwm543il5d8:21:15",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div>`);\nexports.default = ($splice0, $splice1, $splice2) => (() => {\n    var _el$ = _tmpl$();\n    (0, web_3.insert)(_el$, () => ($Shown => (0, web_2.createComponent)($Shown, {}))($splice0()), null);\n    (0, web_3.insert)(_el$, () => ($Shown => (0, web_2.createComponent)($Shown, {}))($splice1()), null);\n    (0, web_3.insert)(_el$, () => ($Bump => (0, web_2.createComponent)($Bump, {}))($splice2()), null);\n    return _el$;\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAoBkB,CAAAA,QAAA,EAAAC,QAAA,EAAAC,QAAA;IAAA,IAAAC,IAAA,GAAAC,MAAA;IAAAC,gBAAA,EAAAF,IAAA,QAEd,CAAAG,MAAA,IAAAC,yBAAA,EAACD,MAAM,KAAG,EAATN,QAAA,EAAM,CACP;IAAAK,gBAAA,EAAAF,IAAA,SAAAG,MAAA,IAAAC,yBAAA,EAACD,MAAM,KAAG,EAATL,QAAA,EAAM,CACP;IAAAI,gBAAA,EAAAF,IAAA,SAAAK,KAAA,IAAAD,yBAAA,EAACC,KAAK,KAAG,EAARN,QAAA,EAAK,CACR;IAAA,OAAAC,IAAA;AAAA,IACD","names":["$splice0","$splice1","$splice2","_el$","_tmpl$","_$insert","$Shown","_$createComponent","$Bump"],"ignoreList":[],"sources":["once/shared.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_6 = {
  id: "1mvwm543il5d8:32:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1, $splice2) => $splice0().createRoot(() => {\n    const pair = [$splice1(), $splice2()];\n    return pair[0] === pair[1];\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA+BwB,CAAAA,QAAA,EAAAC,QAAA,EAAAC,QAAA,KAAAF,QAAA,EAAM,CAACG,UAAU,CAAC;IAClC,MAAMC,IAAI,GAAG,CAACH,QAAA,EAAM,EAAEC,QAAA,EAAM,CAAC;IAC7B,OAAOE,IAAI,CAAC,CAAC,CAAC,KAAKA,IAAI,CAAC,CAAC,CAAC;AAC5B,CAAC,CAAC","names":["$splice0","$splice1","$splice2","createRoot","pair"],"ignoreList":[],"sources":["once/shared.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
const Solid = cs.create($module_1, []);
// A script is one value for the bundle, made at its top: every read is that
// value, as a module-level `const` is in plain TypeScript. A signal made once
// is one signal, which every component reading it shares.
const count = cs.create($module_2, [Solid]);
const Shown = cs.create($module_3, [count]);
const Bump = cs.create($module_4, [count, count]);
const shared = cs.create($module_5, [Shown, Shown, Bump]);
describe("a script", () => {
  it("is one value at every read", async () => {
    assert.equal(
      await evaluate(cs.create($module_6, [Solid, count, count])),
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
