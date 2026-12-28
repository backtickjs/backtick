import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import { evaluate } from "../evaluate.ts";
import { render, screen } from "@solidjs/testing-library";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "3vr8ows2ii2yt:8:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    ErrorBoundary: require("solid-js").ErrorBoundary,\n    Index: require("solid-js").Index,\n    Match: require("solid-js").Match,\n    Suspense: require("solid-js").Suspense,\n    Switch: require("solid-js").Switch,\n    Portal: require("solid-js/web").Portal\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAOmB;IACRA,aAAA,EAAAC,OAAA,aAAAD,aAAA;IAAeE,KAAA,EAAAD,OAAA,aAAAC,KAAA;IAAOC,KAAA,EAAAF,OAAA,aAAAE,KAAA;IAAOC,QAAA,EAAAH,OAAA,aAAAG,QAAA;IAAUC,MAAA,EAAAJ,OAAA,aAAAI,MAAA;IACvCC,MAAA,EAAAL,OAAA,iBAAAK;CAAA","names":["ErrorBoundary","require","Index","Match","Suspense","Switch","Portal"],"ignoreList":[],"sources":["render/control-flow.test.tsx"]}',
  params: [],
  dependencies: ["solid-js", "solid-js/web"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "3vr8ows2ii2yt:17:16",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<ul>`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<li>`);\nexports.default = ($prelude0, $splice1) => {\n    const { Index } = $prelude0();\n    return (() => {\n        var _el$ = _tmpl$();\n        (0, web_2.insert)(_el$, (0, web_3.createComponent)(Index, {\n            get each() {\n                return $splice1();\n            },\n            children: (row, index) => (() => {\n                var _el$2 = _tmpl$2();\n                (0, web_2.insert)(_el$2, () => index + ": " + row());\n                return _el$2;\n            })()\n        }));\n        return _el$;\n    })();\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAgBmB,CAAAA,SAAA,EAAAC,QAAA;;;;2DAEdC,KAAK;YAAA,IAACC,IAAIA;gBAAA,OAAEF,QAAA,EAAK;YAAA;YAAAG,QAAA,EACfA,CAACC,GAAiB,EAAEC,KAAa;gBAAA,IAAAC,KAAA,GAAAC,OAAA;gBAAAC,gBAAA,EAAAF,KAAA,QAAUD,KAAK,GAAG,IAAI,GAAGD,GAAG,EAAE;gBAAA,OAAAE,KAAA;YAAA;SAAM;QAAA,OAAAG,IAAA;IAAA;CAG3E","names":["$prelude0","$splice1","Index","each","children","row","index","_el$2","_tmpl$2","_$insert","_el$"],"ignoreList":[],"sources":["render/control-flow.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_3 = {
  id: "3vr8ows2ii2yt:25:17",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<p>wrong`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<p>right`), _tmpl$3 = /*#__PURE__*/ (0, web_1.template)(`<p>none`);\nexports.default = $prelude0 => {\n    const { Switch, Match } = $prelude0();\n    return (0, web_2.createComponent)(Switch, {\n        get fallback() {\n            return _tmpl$3();\n        },\n        get children() {\n            return [(0, web_2.createComponent)(Match, {\n                    when: 1 > 2,\n                    get children() {\n                        return _tmpl$();\n                    }\n                }), (0, web_2.createComponent)(Match, {\n                    when: 2 > 1,\n                    get children() {\n                        return _tmpl$2();\n                    }\n                })];\n        }\n    });\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBAwBoBA,SAAA;;sCACjBC,MAAM;QAAA,IAACC,QAAQA;YAAA,OAAAC,OAAA;QAAA;QAAA,IAAAC;YAAA,QAAAC,yBAAA,EACbC,KAAK;oBAACC,IAAI,EAAE,CAAC,GAAG,CAAC;oBAAA,IAAAH;wBAAA,OAAAI,MAAA;oBAAA;iBAAA,GAAAH,yBAAA,EAGjBC,KAAK;oBAACC,IAAI,EAAE,CAAC,GAAG,CAAC;oBAAA,IAAAH;wBAAA,OAAAK,OAAA;oBAAA;iBAAA;QAAA;KAAA;CAIrB","names":["$prelude0","Switch","fallback","_tmpl$3","children","_$createComponent","Match","when","_tmpl$","_tmpl$2"],"ignoreList":[],"sources":["render/control-flow.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_4 = {
  id: "3vr8ows2ii2yt:39:16",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => () => {\n    throw "drawn wrong";\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAsCmB;IACjB,MAAM,aAAa;AACrB,CAAC","names":[],"ignoreList":[],"sources":["render/control-flow.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "module",
};
const $module_5 = {
  id: "3vr8ows2ii2yt:42:15",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<p>caught`);\nexports.default = ($prelude0, $splice1) => {\n    const { ErrorBoundary } = $prelude0();\n    return () => (0, web_2.createComponent)(ErrorBoundary, {\n        get fallback() {\n            return _tmpl$();\n        },\n        get children() {\n            return ($Thrower => (0, web_2.createComponent)($Thrower, {}))($splice1());\n        }\n    });\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBAyCkB,CAAAA,SAAA,EAAAC,QAAA;;WAAA,MAAAC,yBAAA,EACfC,aAAa;QAAA,IAACC,QAAQA;YAAA,OAAAC,MAAA;QAAA;QAAA,IAAAC;YAAA,OACrB,CAAAC,QAAA,IAAAL,yBAAA,EAACK,QAAQ,KAAG,EAAXN,QAAA,EAAQ,CACX;QAAA;KAAA,CACD;CAAA","names":["$prelude0","$splice1","_$createComponent","ErrorBoundary","fallback","_tmpl$","children","$Thrower"],"ignoreList":[],"sources":["render/control-flow.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_6 = {
  id: "3vr8ows2ii2yt:48:18",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<p>loaded`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<p>loading`);\nexports.default = $prelude0 => {\n    const { Suspense } = $prelude0();\n    return () => (0, web_2.createComponent)(Suspense, {\n        get fallback() {\n            return _tmpl$2();\n        },\n        get children() {\n            return _tmpl$();\n        }\n    });\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBA+CqBA,SAAA;;WAAA,MAAAC,yBAAA,EAClBC,QAAQ;QAAA,IAACC,QAAQA;YAAA,OAAAC,OAAA;QAAA;QAAA,IAAAC;YAAA,OAAAC,MAAA;QAAA;KAAA,CAGnB;CAAA","names":["$prelude0","_$createComponent","Suspense","fallback","_tmpl$2","children","_tmpl$"],"ignoreList":[],"sources":["render/control-flow.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_7 = {
  id: "3vr8ows2ii2yt:54:17",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<p>elsewhere`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<div><p>here`);\nexports.default = $prelude0 => {\n    const { Portal } = $prelude0();\n    return () => (() => {\n        var _el$ = _tmpl$2(), _el$2 = _el$.firstChild;\n        (0, web_2.insert)(_el$, (0, web_3.createComponent)(Portal, {\n            get children() {\n                return _tmpl$();\n            }\n        }), null);\n        return _el$;\n    })();\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAqDoBA,SAAA;;WAAA;QAAA,IAAAC,IAAA,GAAAC,OAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA;QAAAC,gBAAA,EAAAJ,IAAA,EAAAK,yBAAA,EAGfC,MAAM;YAAA,IAAAC;gBAAA,OAAAC,MAAA;YAAA;SAAA;QAAA,OAAAR,IAAA;IAAA,IAIV;CAAA","names":["$prelude0","_el$","_tmpl$2","_el$2","firstChild","_$insert","_$createComponent","Portal","children","_tmpl$"],"ignoreList":[],"sources":["render/control-flow.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const cs = prelude.cs;
// Solid's control flow in a script, as Solid types and draws it.
const rows = ["first", "second"];
const indexed = cs.create($module_2, [$prelude_1, rows]);
const switched = cs.create($module_3, [$prelude_1]);
// A boundary, a portal and what they hold are components, drawn where they're
// placed, as in plain Solid: made at load, they'd have no owner to catch,
// suspend or clean up in.
const Thrower = cs.create($module_4, []);
const caught = cs.create($module_5, [$prelude_1, Thrower]);
const suspended = cs.create($module_6, [$prelude_1]);
const portaled = cs.create($module_7, [$prelude_1]);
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
