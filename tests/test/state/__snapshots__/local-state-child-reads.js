import { jsx as _jsx } from "@backtickjs/jsx-solid/jsx-runtime";
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { userEvent } from "@testing-library/user-event";
import { snapshotCase } from "../snapshotCase.ts";
import { children, drawn, fontSize } from "./dom.ts";
const $module_1 = {
  id: "1hqlcmo1gxi1d:10:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBASiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["state/local-state-child-reads.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "1hqlcmo1gxi1d:27:6",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nconst web_4 = require("solid-js/web");\nconst web_5 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><span>`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<span>marker`);\nexports.default = ($splice0, $splice1, $splice2, $splice3, $splice4, $splice5) => (() => {\n    var _el$ = _tmpl$(), _el$2 = _el$.firstChild;\n    (0, web_5.insert)(_el$2, () => "row " + $splice2() + " of " + $splice3()[0]());\n    (0, web_5.insert)(_el$, (() => {\n        var _c$ = (0, web_4.memo)(() => $splice4()[0]() === $splice5());\n        return () => _c$() ? _tmpl$2() : null;\n    })(), null);\n    (0, web_3.effect)(_$p => (0, web_2.style)(_el$2, "font-size: " + ($splice0()[0]() === $splice1() ? 20 : 16) + "px", _$p));\n    return _el$;\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;;;kBA0BS,CAAAA,QAAA,EAAAC,QAAA,EAAAC,QAAA,EAAAC,QAAA,EAAAC,QAAA,EAAAC,QAAA;IAAA,IAAAC,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA;IAAAC,gBAAA,EAAAF,KAAA,QAGF,MAAM,GAAGN,QAAA,EAAG,GAAG,MAAM,GAAGC,QAAA,EAAS,CAAC,CAAC,CAAC,EAAE;IAAAO,gBAAA,EAAAJ,IAAA;QAAA,IAAAK,GAAA,GAAAC,cAAA,QAExCR,QAAA,EAAS,CAAC,CAAC,CAAC,EAAE,KAAKC,QAAA,EAAG;QAAA,aAAtBM,GAAA,KAAAE,OAAA,KAA+C,IAAI;IAAA;IAAAC,gBAAA,EAAAC,GAAA,IAAAC,eAAA,EAAAR,KAAA,EAHvC,aAAa,IAAIR,QAAA,EAAS,CAAC,CAAC,CAAC,EAAE,KAAKC,QAAA,EAAG,GAAG,EAAE,GAAG,EAAE,CAAC,GAAG,IAAI,EAAAc,GAAA;IAAA,OAAAT,IAAA;AAAA,IAKzE","names":["$splice0","$splice1","$splice2","$splice3","$splice4","$splice5","_el$","_tmpl$","_el$2","firstChild","_$insert","_c$","_$memo","_tmpl$2","_$effect","_$p","_$style"],"ignoreList":[],"sources":["state/local-state-child-reads.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_3 = {
  id: "1hqlcmo1gxi1d:36:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><span>select`);\nexports.default = ($splice0, $splice1, $splice2) => () => {\n    const selected = $splice0().createSignal(0);\n    return (() => {\n        var _el$ = _tmpl$(), _el$2 = _el$.firstChild;\n        _el$2.$$click = () => selected[1](1);\n        (0, web_3.insert)(_el$, () => $splice1(selected), null);\n        (0, web_3.insert)(_el$, () => $splice2(selected), null);\n        return _el$;\n    })();\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAmCwB,CAAAA,QAAA,EAAAC,QAAA,EAAAC,QAAA;IACtB,MAAMC,QAAQ,GAAGH,QAAA,EAAM,CAACI,YAAY,CAAC,CAAC,CAAC;IACvC;QAAA,IAAAC,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA;QAAAD,KAAA,CAAAE,OAAA,GAEmB,MAAMN,QAAQ,CAAC,CAAC,CAAC,CAAC,CAAC,CAAC;QAAAO,gBAAA,EAAAL,IAAA,QAClCJ,QAAA,CAAAE,QAAA,CAAsD;QAAAO,gBAAA,EAAAL,IAAA,QACtDH,QAAA,CAAAC,QAAA,CAAsD;QAAA,OAAAE,IAAA;IAAA;AAG7D,CAAC;AAAAM,wBAAA","names":["$splice0","$splice1","$splice2","selected","createSignal","_el$","_tmpl$","_el$2","firstChild","$$click","_$insert","_$delegateEvents"],"ignoreList":[],"sources":["state/local-state-child-reads.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: ["selected$1hqlcmo1gxi1d$0"] },
    { kind: "splice", bindings: ["selected$1hqlcmo1gxi1d$0"] },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_4 = {
  id: "1hqlcmo1gxi1d:41:26",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => 0;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAwC6B,OAAC","names":[],"ignoreList":[],"sources":["state/local-state-child-reads.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "module",
};
const $module_5 = {
  id: "1hqlcmo1gxi1d:41:43",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $capture0 => $capture0;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAwC8CA,SAAA,IAAAA,SAAQ","names":["$capture0"],"ignoreList":[],"sources":["state/local-state-child-reads.test.tsx"]}',
  params: [{ kind: "capture", key: "selected$1hqlcmo1gxi1d$0" }],
  dependencies: [],
  scope: "module",
};
const $module_6 = {
  id: "1hqlcmo1gxi1d:42:26",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => 1;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAyC6B,OAAC","names":[],"ignoreList":[],"sources":["state/local-state-child-reads.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "module",
};
const $module_7 = {
  id: "1hqlcmo1gxi1d:42:43",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $capture0 => $capture0;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAyC8CA,SAAA,IAAAA,SAAQ","names":["$capture0"],"ignoreList":[],"sources":["state/local-state-child-reads.test.tsx"]}',
  params: [{ kind: "capture", key: "selected$1hqlcmo1gxi1d$0" }],
  dependencies: [],
  scope: "module",
};
const $module_8 = {
  id: "1hqlcmo1gxi1d:65:29",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($ReadingPanel => (0, web_1.createComponent)($ReadingPanel, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAgEgCA,QAAA,KAAAC,aAAA,IAAAC,yBAAA,EAACD,aAAa,KAAG,EAAhBD,QAAA,EAAa,CAAG","names":["$splice0","$ReadingPanel","_$createComponent"],"ignoreList":[],"sources":["state/local-state-child-reads.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_9 = {
  id: "1hqlcmo1gxi1d:84:40",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($ReadingPanel => (0, web_1.createComponent)($ReadingPanel, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAmF2CA,QAAA,KAAAC,aAAA,IAAAC,yBAAA,EAACD,aAAa,KAAG,EAAhBD,QAAA,EAAa,CAAG","names":["$splice0","$ReadingPanel","_$createComponent"],"ignoreList":[],"sources":["state/local-state-child-reads.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const Solid = cs.create($module_1, []);
// A child reading a signal it was handed, in all three positions at once: a prop,
// a text child, and a branch deciding which elements exist. The script that
// declares the signal never reads it, so a write reaches each `ReadingRow` with
// the arguments it already had — the same handle object, the same id.
//
// Nothing a row was given is different, and everything it draws is. Skipping
// on the arguments alone leaves both rows stale: a handle is one object
// whatever its signal holds. The branch is the half no amount of recomputing a
// prop can answer for.
const ReadingRow = async ({ id, selected }) =>
  cs.create($module_2, [selected, id, id, selected, selected, id]);
const ReadingPanel = cs.create($module_3, [
  Solid,
  _jsx(ReadingRow, {
    id: cs.create($module_4, []),
    selected: cs.create($module_5, []),
  }),
  _jsx(ReadingRow, {
    id: cs.create($module_6, []),
    selected: cs.create($module_7, []),
  }),
]);
// What one `ReadingRow` draws, in the three positions it read the signal from: a
// prop, a text child, and a branch.
function readRow(row) {
  const [label, marker] = children(row);
  assert.ok(label !== undefined, "expected a label");
  return {
    size: fontSize(label),
    text: label.firstChild?.nodeValue,
    marked: marker !== undefined,
  };
}
describe("local state", () => {
  it("a child redraws everything it read of a signal it was handed", async () => {
    const view = await drawn(cs.create($module_8, [ReadingPanel]));
    const [button, ...rows] = children(view);
    assert.ok(button !== undefined && rows.length === 2);
    // Nothing either row was given changes across the write — the same handle
    // object and the same id — so every assertion here is one the arguments
    // alone cannot answer. A prop, a text child, and a branch, per row.
    assert.deepEqual(rows.map(readRow), [
      { size: 20, text: "row 0 of 0", marked: true },
      { size: 16, text: "row 1 of 0", marked: false },
    ]);
    await userEvent.click(button);
    assert.deepEqual(rows.map(readRow), [
      { size: 16, text: "row 0 of 1", marked: false },
      { size: 20, text: "row 1 of 1", marked: true },
    ]);
  });
});
it("ReadingPanel", async (t) => {
  await snapshotCase(t, "ReadingPanel", cs.create($module_9, [ReadingPanel]));
});
