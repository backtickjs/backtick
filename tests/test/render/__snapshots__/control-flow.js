import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { evaluate } from "../evaluate.ts";
import { render, screen } from "@solidjs/testing-library";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "23untrumd48l:8:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAOiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["render/control-flow.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "23untrumd48l:9:17",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js/web");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAQoB,MAAAA,OAAO,CAAC,cAAc,CAAC","names":["require"],"ignoreList":[],"sources":["render/control-flow.test.tsx"]}',
  params: [],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_3 = {
  id: "23untrumd48l:15:16",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<ul>`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<li>`);\nexports.default = ($splice0, $splice1) => (() => {\n    var _el$ = _tmpl$();\n    (0, web_3.insert)(_el$, () => ($Solid => (0, web_2.createComponent)($Solid.Index, {\n        get each() {\n            return $splice1();\n        },\n        children: (row, index) => (() => {\n            var _el$2 = _tmpl$2();\n            (0, web_3.insert)(_el$2, () => index + ": " + row());\n            return _el$2;\n        })()\n    }))($splice0()));\n    return _el$;\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAcmB,CAAAA,QAAA,EAAAC,QAAA;IAAA,IAAAC,IAAA,GAAAC,MAAA;IAAAC,gBAAA,EAAAF,IAAA,QAEf,CAAAG,MAAA,IAAAC,yBAAA,EAACD,MAAM,CAACE,KAAK;QAAA,IAACC,IAAIA;YAAA,OAAEP,QAAA,EAAK;QAAA;QAAAQ,QAAA,EACtBA,CAACC,GAAiB,EAAEC,KAAa;YAAA,IAAAC,KAAA,GAAAC,OAAA;YAAAT,gBAAA,EAAAQ,KAAA,QAAUD,KAAK,GAAG,IAAI,GAAGD,GAAG,EAAE;YAAA,OAAAE,KAAA;QAAA;KAAM,CACzD,EAFdZ,QAAA,EAAM,CAGT;IAAA,OAAAE,IAAA;AAAA,IACD","names":["$splice0","$splice1","_el$","_tmpl$","_$insert","$Solid","_$createComponent","Index","each","children","row","index","_el$2","_tmpl$2"],"ignoreList":[],"sources":["render/control-flow.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_4 = {
  id: "23untrumd48l:23:17",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<p>none`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<p>wrong`), _tmpl$3 = /*#__PURE__*/ (0, web_1.template)(`<p>right`);\nexports.default = ($splice0, $splice1, $splice2) => ($Solid => (0, web_2.createComponent)($Solid.Switch, {\n    get fallback() {\n        return _tmpl$();\n    },\n    get children() {\n        return [(0, web_3.memo)(() => ($Solid => (0, web_2.createComponent)($Solid.Match, {\n                when: 1 > 2,\n                get children() {\n                    return _tmpl$2();\n                }\n            }))($splice1())), (0, web_3.memo)(() => ($Solid => (0, web_2.createComponent)($Solid.Match, {\n                when: 2 > 1,\n                get children() {\n                    return _tmpl$3();\n                }\n            }))($splice2()))];\n    }\n}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAsBoB,CAAAA,QAAA,EAAAC,QAAA,EAAAC,QAAA,KAClB,CAAAC,MAAA,IAAAC,yBAAA,EAACD,MAAM,CAACE,MAAM;IAAA,IAACC,QAAQA;QAAA,OAAAC,MAAA;IAAA;IAAA,IAAAC;QAAA,QAAAC,cAAA,QACrB,CAAAN,MAAA,IAAAC,yBAAA,EAACD,MAAM,CAACO,KAAK;gBAACC,IAAI,EAAE,CAAC,GAAG,CAAC;gBAAA,IAAAH;oBAAA,OAAAI,OAAA;gBAAA;aAAA,CAEV,EAFdX,QAAA,EAAM,CAGP,GAAAQ,cAAA,SAAAN,MAAA,IAAAC,yBAAA,EAACD,MAAM,CAACO,KAAK;gBAACC,IAAI,EAAE,CAAC,GAAG,CAAC;gBAAA,IAAAH;oBAAA,OAAAK,OAAA;gBAAA;aAAA,CAEV,EAFdX,QAAA,EAAM,CAGT;IAAA;CAAA,CAAgB,EAPfF,QAAA,EAAM,CAQR","names":["$splice0","$splice1","$splice2","$Solid","_$createComponent","Switch","fallback","_tmpl$","children","_$memo","Match","when","_tmpl$2","_tmpl$3"],"ignoreList":[],"sources":["render/control-flow.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_5 = {
  id: "23untrumd48l:37:16",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => () => {\n    throw "drawn wrong";\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAoCmB;IACjB,MAAM,aAAa;AACrB,CAAC","names":[],"ignoreList":[],"sources":["render/control-flow.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "module",
};
const $module_6 = {
  id: "23untrumd48l:40:15",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<p>caught`);\nexports.default = ($splice0, $splice1) => () => ($Solid => (0, web_2.createComponent)($Solid.ErrorBoundary, {\n    get fallback() {\n        return _tmpl$();\n    },\n    get children() {\n        return ($Thrower => (0, web_2.createComponent)($Thrower, {}))($splice1());\n    }\n}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBAuCkB,CAAAA,QAAA,EAAAC,QAAA,WAChB,CAAAC,MAAA,IAAAC,yBAAA,EAACD,MAAM,CAACE,aAAa;IAAA,IAACC,QAAQA;QAAA,OAAAC,MAAA;IAAA;IAAA,IAAAC;QAAA,OAC5B,CAAAC,QAAA,IAAAL,yBAAA,EAACK,QAAQ,KAAG,EAAXP,QAAA,EAAQ,CACX;IAAA;CAAA,CAAuB,EAFtBD,QAAA,EAAM,CAGR","names":["$splice0","$splice1","$Solid","_$createComponent","ErrorBoundary","fallback","_tmpl$","children","$Thrower"],"ignoreList":[],"sources":["render/control-flow.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_7 = {
  id: "23untrumd48l:46:18",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<p>loaded`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<p>loading`);\nexports.default = $splice0 => () => ($Solid => (0, web_2.createComponent)($Solid.Suspense, {\n    get fallback() {\n        return _tmpl$2();\n    },\n    get children() {\n        return _tmpl$();\n    }\n}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBA6CqBA,QAAA,UACnB,CAAAC,MAAA,IAAAC,yBAAA,EAACD,MAAM,CAACE,QAAQ;IAAA,IAACC,QAAQA;QAAA,OAAAC,OAAA;IAAA;IAAA,IAAAC;QAAA,OAAAC,MAAA;IAAA;CAAA,CAEP,EAFjBP,QAAA,EAAM,CAGR","names":["$splice0","$Solid","_$createComponent","Suspense","fallback","_tmpl$2","children","_tmpl$"],"ignoreList":[],"sources":["render/control-flow.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_8 = {
  id: "23untrumd48l:52:17",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><p>here`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<p>elsewhere`);\nexports.default = $splice0 => () => (() => {\n    var _el$ = _tmpl$(), _el$2 = _el$.firstChild;\n    (0, web_3.insert)(_el$, () => ($SolidWeb => (0, web_2.createComponent)($SolidWeb.Portal, {\n        get children() {\n            return _tmpl$2();\n        }\n    }))($splice0()), null);\n    return _el$;\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAmDoBA,QAAA;IAAA,IAAAC,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA;IAAAC,gBAAA,EAAAJ,IAAA,QAGhB,CAAAK,SAAA,IAAAC,yBAAA,EAACD,SAAS,CAACE,MAAM;QAAA,IAAAC;YAAA,OAAAC,OAAA;QAAA;KAAA,CAEE,EAFlBV,QAAA,EAAS,CAGZ;IAAA,OAAAC,IAAA;AAAA,IACD","names":["$splice0","_el$","_tmpl$","_el$2","firstChild","_$insert","$SolidWeb","_$createComponent","Portal","children","_tmpl$2"],"ignoreList":[],"sources":["render/control-flow.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const Solid = cs.create($module_1, []);
const SolidWeb = cs.create($module_2, []);
// Solid's control flow in a script, as Solid types and draws it.
const rows = ["first", "second"];
const indexed = cs.create($module_3, [Solid, rows]);
const switched = cs.create($module_4, [Solid, Solid, Solid]);
// A boundary, a portal and what they hold are components, drawn where they're
// placed, as in plain Solid: made at load, they'd have no owner to catch,
// suspend or clean up in.
const Thrower = cs.create($module_5, []);
const caught = cs.create($module_6, [Solid, Thrower]);
const suspended = cs.create($module_7, [Solid]);
const portaled = cs.create($module_8, [SolidWeb]);
describe("control flow in a script", () => {
  it("draws each position with Index", async () => {
    render(await evaluate(() => indexed));
    assert.deepEqual(
      screen.getAllByRole("listitem").map((item) => item.textContent),
      ["0: first", "1: second"],
    );
  });
  it("draws the first Match that holds", async () => {
    render(await evaluate(() => switched));
    assert.ok(screen.getByText("right"));
    assert.equal(screen.queryByText("wrong"), null);
  });
  it("draws the fallback of an ErrorBoundary around a script that throws", async () => {
    render(await evaluate(caught));
    assert.ok(screen.getByText("caught"));
  });
  it("draws a Portal's children outside where it stands", async () => {
    const { container } = render(await evaluate(portaled));
    assert.ok(container.textContent?.includes("here"));
    assert.ok(!container.textContent?.includes("elsewhere"));
    assert.ok(screen.getByText("elsewhere"));
  });
  it("draws Suspense's children when nothing is pending", async () => {
    render(await evaluate(suspended));
    assert.ok(screen.getByText("loaded"));
  });
});
it("indexed", async (t) => {
  await snapshotCase(t, "indexed", indexed);
});
it("switched", async (t) => {
  await snapshotCase(t, "switched", switched);
});
