import { jsx as _jsx } from "@backtickjs/jsx-solid/jsx-runtime";
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { snapshotCase } from "../snapshotCase.ts";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "1mx48upr9g1tv:11:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createSignal: require("solid-js").createSignal\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAUmB;IACRA,YAAA,EAAAC,OAAA,aAAAD;CAAA","names":["createSignal","require"],"ignoreList":[],"sources":["render/script-bound-tag-carried.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "1mx48upr9g1tv:18:18",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<i>`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<section>`);\nexports.default = $splice0 => () => {\n    const Badge = p => (() => {\n        var _el$ = _tmpl$();\n        (0, web_3.insert)(_el$, () => "panel " + p.n);\n        return _el$;\n    })();\n    return (() => {\n        var _el$2 = _tmpl$2();\n        (0, web_3.insert)(_el$2, (0, web_2.createComponent)(Badge, {\n            n: 0\n        }), null);\n        (0, web_3.insert)(_el$2, () => $splice0().body, null);\n        return _el$2;\n    })();\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAiBqBA,QAAA;IACjB,MAAMC,KAAK,GAAIC,CAAgB;QAAA,IAAAC,IAAA,GAAAC,MAAA;QAAAC,gBAAA,EAAAF,IAAA,QAAS,QAAQ,GAAGD,CAAC,CAACI,CAAC;QAAA,OAAAH,IAAA;IAAA,IAAK;IAC3D;QAAA,IAAAI,KAAA,GAAAC,OAAA;QAAAH,gBAAA,EAAAE,KAAA,EAAAE,yBAAA,EAEKR,KAAK;YAACK,CAAC,EAAE;SAAC;QAAAD,gBAAA,EAAAE,KAAA,QACVP,QAAA,EAAM,CAACU,IAAI;QAAA,OAAAH,KAAA;IAAA;AAGlB,CAAC","names":["$splice0","Badge","p","_el$","_tmpl$","_$insert","n","_el$2","_tmpl$2","_$createComponent","body"],"ignoreList":[],"sources":["render/script-bound-tag-carried.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_3 = {
  id: "1mx48upr9g1tv:27:9",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Section => (0, web_1.createComponent)($Section, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBA0BYA,QAAA,KAAAC,QAAA,IAAAC,yBAAA,EAACD,QAAQ,KAAG,EAAXD,QAAA,EAAQ,CAAG","names":["$splice0","$Section","_$createComponent"],"ignoreList":[],"sources":["render/script-bound-tag-carried.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_4 = {
  id: "1mx48upr9g1tv:34:30",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<b>`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<div><button>more`);\nexports.default = ($prelude0, $splice1) => {\n    const { createSignal } = $prelude0();\n    return () => {\n        const [count, setCount] = createSignal(0);\n        const Badge = p => (() => {\n            var _el$ = _tmpl$();\n            (0, web_3.insert)(_el$, () => "outer " + p.n, null);\n            (0, web_3.insert)(_el$, () => p.children, null);\n            return _el$;\n        })();\n        return (() => {\n            var _el$2 = _tmpl$2(), _el$3 = _el$2.firstChild;\n            (0, web_3.insert)(_el$2, () => $splice1(count, Badge), _el$3);\n            _el$3.$$click = () => setCount(count() + 1);\n            return _el$2;\n        })();\n    };\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAiCiC,CAAAA,SAAA,EAAAC,QAAA;;WAAA;QAC/B,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGC,YAAY,CAAC,CAAC,CAAC;QACzC,MAAMC,KAAK,GAAIC,CAAuC;YAAA,IAAAC,IAAA,GAAAC,MAAA;YAAAC,gBAAA,EAAAF,IAAA,QAEjD,QAAQ,GAAGD,CAAC,CAACI,CAAC;YAAAD,gBAAA,EAAAF,IAAA,QACdD,CAAC,CAACK,QAAQ;YAAA,OAAAJ,IAAA;QAAA,IAEd;QAED;YAAA,IAAAK,KAAA,GAAAC,OAAA,IAAAC,KAAA,GAAAF,KAAA,CAAAG,UAAA;YAAAN,gBAAA,EAAAG,KAAA,QAGMX,QAAA,CAAAC,KAAA,EAAAG,KAAA,CASF,EAAAS,KAAA;YAAAA,KAAA,CAAAE,OAAA,GACiB,MAAMb,QAAQ,CAACD,KAAK,EAAE,GAAG,CAAC,CAAC;YAAA,OAAAU,KAAA;QAAA;IAGlD,CAAC;CAAA;AAAAK,wBAAA","names":["$prelude0","$splice1","count","setCount","createSignal","Badge","p","_el$","_tmpl$","_$insert","n","children","_el$2","_tmpl$2","_el$3","firstChild","$$click","_$delegateEvents"],"ignoreList":[],"sources":["render/script-bound-tag-carried.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    {
      kind: "splice",
      bindings: ["count$1mx48upr9g1tv$2", "Badge$1mx48upr9g1tv$4"],
    },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_5 = {
  id: "1mx48upr9g1tv:48:18",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<u>`);\nexports.default = ($capture0, $capture1) => (0, web_2.createComponent)($capture0, {\n    get n() {\n        return $capture1();\n    },\n    get children() {\n        var _el$ = _tmpl$();\n        (0, web_3.insert)(_el$, () => "kid " + $capture1());\n        return _el$;\n    }\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBA+CqB,CAAAA,SAAA,EAAAC,SAAA,KAAAC,yBAAA,EACNF,SAAK;IAAA,IAACG,CAACA;QAAA,OAAEF,SAAK,EAAE;IAAA;IAAA,IAAAG;QAAA,IAAAC,IAAA,GAAAC,MAAA;QAAAC,gBAAA,EAAAF,IAAA,QACX,MAAM,GAAGJ,SAAK,EAAE;QAAA,OAAAI,IAAA;IAAA;CAAA,CAEvB","names":["$capture0","$capture1","_$createComponent","n","children","_el$","_tmpl$","_$insert"],"ignoreList":[],"sources":["render/script-bound-tag-carried.test.tsx"]}',
  params: [
    { kind: "capture", key: "Badge$1mx48upr9g1tv$4" },
    { kind: "capture", key: "count$1mx48upr9g1tv$2" },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_6 = {
  id: "1mx48upr9g1tv:65:4",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($ScriptBoundTagCarried => (0, web_1.createComponent)($ScriptBoundTagCarried, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAgEOA,QAAA,KAAAC,sBAAA,IAAAC,yBAAA,EAACD,sBAAsB,KAAG,EAAzBD,QAAA,EAAsB,CAAG","names":["$splice0","$ScriptBoundTagCarried","_$createComponent"],"ignoreList":[],"sources":["render/script-bound-tag-carried.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_7 = {
  id: "1mx48upr9g1tv:71:32",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($ScriptBoundTagCarried => (0, web_1.createComponent)($ScriptBoundTagCarried, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAsEmCA,QAAA,KAAAC,sBAAA,IAAAC,yBAAA,EAACD,sBAAsB,KAAG,EAAzBD,QAAA,EAAsB,CAAG","names":["$splice0","$ScriptBoundTagCarried","_$createComponent"],"ignoreList":[],"sources":["render/script-bound-tag-carried.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const cs = prelude.cs;
// A host component whose script declares its own `Badge`, and draws what it was
// handed beside it.
async function Panel(props) {
  const Section = cs.create($module_2, [props]);
  return cs.create($module_3, [Section]);
}
// A script handed to `Panel` as a prop, naming a function the script around it
// holds. It lands inside `Panel`'s script, whose own `Badge` is in scope there
// — and still calls the one it was written under, since that is the binding it
// carries. The tag holds children too, read through the same record.
const ScriptBoundTagCarried = cs.create($module_4, [
  $prelude_1,
  _jsx(Panel, { body: cs.create($module_5, []) }),
]);
it("scriptBoundTagCarried", async (t) => {
  await snapshotCase(
    t,
    "scriptBoundTagCarried",
    cs.create($module_6, [ScriptBoundTagCarried]),
  );
});
describe("a tag naming a function the script holds", () => {
  it("calls the one it was written under, drawn where another is in scope", async () => {
    render(await evaluate(() => cs.create($module_7, [ScriptBoundTagCarried])));
    const panel = screen.getByText("panel 0");
    const badge = screen.getByText("outer 0");
    assert.equal(badge.tagName.toLowerCase(), "b");
    await userEvent.click(screen.getByRole("button", { name: "more" }));
    assert.equal(screen.getByText("outer 1"), badge, "the same <b>");
    assert.ok(screen.getByText("kid 1"));
    assert.equal(
      screen.getByText("panel 0"),
      panel,
      "the panel's own, untouched",
    );
  });
});
