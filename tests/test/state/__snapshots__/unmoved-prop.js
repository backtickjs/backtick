import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { userEvent } from "@testing-library/user-event";
import { snapshotCase } from "../snapshotCase.ts";
import { children, drawn } from "./dom.ts";
const $module_1 = {
  id: "2lbyreb7spcoi:8:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAOiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["state/unmoved-prop.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "2lbyreb7spcoi:14:23",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nconst web_4 = require("solid-js/web");\nconst web_5 = require("solid-js/web");\nconst web_6 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><span>select</span><div>`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<a>`);\nexports.default = ($splice0, $splice1, $splice2) => () => {\n    const [selected, setSelected] = $splice0().createSignal(0);\n    const isSelected = $splice1().createSelector(selected);\n    return (() => {\n        var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling;\n        _el$2.$$click = () => setSelected(1);\n        (0, web_6.insert)(_el$3, () => ($Solid => (0, web_5.createComponent)($Solid.For, {\n            each: [0, 1, 2],\n            children: id => (() => {\n                var _el$4 = _tmpl$2();\n                (0, web_6.insert)(_el$4, "row " + id);\n                (0, web_4.effect)(() => (0, web_3.setAttribute)(_el$4, "href", isSelected(id) ? "#open" : "#closed"));\n                return _el$4;\n            })()\n        }))($splice2()));\n        return _el$;\n    })();\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;;;;kBAa0B,CAAAA,QAAA,EAAAC,QAAA,EAAAC,QAAA;IACxB,MAAM,CAACC,QAAQ,EAAEC,WAAW,CAAC,GAAGJ,QAAA,EAAM,CAACK,YAAY,CAAC,CAAC,CAAC;IACtD,MAAMC,UAAU,GAAGL,QAAA,EAAM,CAACM,cAAc,CAACJ,QAAQ,CAAC;IAClD;QAAA,IAAAK,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA;QAAAH,KAAA,CAAAI,OAAA,GAEmB,MAAMV,WAAW,CAAC,CAAC,CAAC;QAAAW,gBAAA,EAAAH,KAAA,QAEjC,CAAAI,MAAA,IAAAC,yBAAA,EAACD,MAAM,CAACE,GAAG;YAACC,IAAI,EAAE,CAAC,CAAC,EAAE,CAAC,EAAE,CAAC,CAAC;YAAAC,QAAA,EACvBC,EAAU;gBAAA,IAAAC,KAAA,GAAAC,OAAA;gBAAAR,gBAAA,EAAAO,KAAA,EACsC,MAAM,GAAGD,EAAE;gBAAAG,gBAAA,QAAAC,sBAAA,EAAAH,KAAA,UAAlDhB,UAAU,CAACe,EAAE,CAAC,GAAG,OAAO,GAAG,SAAS;gBAAA,OAAAC,KAAA;YAAA;SAC9C,CACU,EAJZpB,QAAA,EAAM,CAKT;QAAA,OAAAM,IAAA;IAAA;AAGN,CAAC;AAAAkB,wBAAA","names":["$splice0","$splice1","$splice2","selected","setSelected","createSignal","isSelected","createSelector","_el$","_tmpl$","_el$2","firstChild","_el$3","nextSibling","$$click","_$insert","$Solid","_$createComponent","For","each","children","id","_el$4","_tmpl$2","_$effect","_$setAttribute","_$delegateEvents"],"ignoreList":[],"sources":["state/unmoved-prop.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_3 = {
  id: "2lbyreb7spcoi:38:29",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($SelectableRows => (0, web_1.createComponent)($SelectableRows, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAqCgCA,QAAA,KAAAC,eAAA,IAAAC,yBAAA,EAACD,eAAe,KAAG,EAAlBD,QAAA,EAAe,CAAG","names":["$splice0","$SelectableRows","_$createComponent"],"ignoreList":[],"sources":["state/unmoved-prop.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_4 = {
  id: "2lbyreb7spcoi:74:42",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($SelectableRows => (0, web_1.createComponent)($SelectableRows, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAyE6CA,QAAA,KAAAC,eAAA,IAAAC,yBAAA,EAACD,eAAe,KAAG,EAAlBD,QAAA,EAAe,CAAG","names":["$splice0","$SelectableRows","_$createComponent"],"ignoreList":[],"sources":["state/unmoved-prop.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const Solid = cs.create($module_1, []);
// A list whose rows ask a selector whether they are the one selected. A write
// re-runs the `href` of only the two rows whose answer changed — the row
// selected, and the row that no longer is. The third is not asked again, and
// the host hears nothing about it.
const SelectableRows = cs.create($module_2, [Solid, Solid, Solid]);
describe("local state", () => {
  // A signal a whole list reads would re-run every row's prop, and Solid writes
  // a single dynamic attribute again even when its value did not change. A
  // selector re-runs only the rows whose answer changed, so the host hears
  // about the two that moved and nothing else — a write per row per selection
  // is what a list of any size would otherwise cost.
  it("a prop that recomputed to what it held is not set again", async () => {
    const view = await drawn(cs.create($module_3, [SelectableRows]));
    const [select, list] = children(view);
    assert.ok(select !== undefined && list !== undefined);
    // What the drawing wrote, watched the way a page watches itself: an
    // observer reports a write even where what it wrote is what the attribute
    // already held, which is the whole question here. Records are kept as
    // they arrive, since a click is awaited and the observer reports meanwhile.
    const records = [];
    const watching = new MutationObserver((arrived) =>
      records.push(...arrived),
    );
    watching.observe(view, { attributes: true, subtree: true });
    const written = () =>
      [...records.splice(0), ...watching.takeRecords()].map((record) => [
        [...list.children].indexOf(record.target),
        record.attributeName,
        record.target.getAttribute(record.attributeName),
      ]);
    const href = () =>
      [...list.children].map((row) => row.getAttribute("href"));
    assert.deepEqual(href(), ["#open", "#closed", "#closed"]);
    written();
    await userEvent.click(select);
    assert.deepEqual(href(), ["#closed", "#open", "#closed"]);
    // The row that was selected and the row now selected, in the order they
    // were built. The third row's answer did not change, so it did not run.
    assert.deepEqual(written(), [
      [0, "href", "#closed"],
      [1, "href", "#open"],
    ]);
  });
});
it("SelectableRows", async (t) => {
  await snapshotCase(
    t,
    "SelectableRows",
    cs.create($module_4, [SelectableRows]),
  );
});
