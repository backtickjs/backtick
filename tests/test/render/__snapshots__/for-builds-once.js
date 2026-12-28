import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { snapshotCase } from "../snapshotCase.ts";
import { settled } from "./dom.ts";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "2h4ejtpwdalif:9:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAQiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["render/for-builds-once.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "2h4ejtpwdalif:21:20",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<em>`);\nexports.default = ($splice0, $splice1, $splice2) => props => {\n    const [items, setItems] = $splice0().createSignal([]);\n    const started = window.setTimeout(() => {\n        if (props.more()) {\n            setItems($splice1());\n        }\n    }, 0);\n    return ($Solid => (0, web_3.createComponent)($Solid.For, {\n        get each() {\n            return items();\n        },\n        children: item => (() => {\n            var _el$ = _tmpl$();\n            (0, web_2.insert)(_el$, item);\n            return _el$;\n        })()\n    }))($splice2());\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAoBuB,CAAAA,QAAA,EAAAC,QAAA,EAAAC,QAAA,KAACC,KAA8B;IACpD,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGL,QAAA,EAAM,CAACM,YAAY,CAAW,EAAE,CAAC;IAE3D,MAAMC,OAAO,GAAGC,MAAM,CAACC,UAAU,CAAC;QAChC,IAAIN,KAAK,CAACO,IAAI,EAAE,EAAE;YAChBL,QAAQ,CAACJ,QAAA,EAAY,CAAC;QACxB;IACF,CAAC,EAAE,CAAC,CAAC;IAEL,OACE,CAAAU,MAAA,IAAAC,yBAAA,EAACD,MAAM,CAACE,GAAG;QAAA,IAACC,IAAIA;YAAA,OAAEV,KAAK,EAAE;QAAA;QAAAW,QAAA,EAAIC,IAAY;YAAA,IAAAC,IAAA,GAAAC,MAAA;YAAAC,gBAAA,EAAAF,IAAA,EAAUD,IAAI;YAAA,OAAAC,IAAA;QAAA;KAAM,CAAc,EAA1Ef,QAAA,EAAM,CAAoE;AAE/E,CAAC","names":["$splice0","$splice1","$splice2","props","items","setItems","createSignal","started","window","setTimeout","more","$Solid","_$createComponent","For","each","children","item","_el$","_tmpl$","_$insert"],"ignoreList":[],"sources":["render/for-builds-once.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_3 = {
  id: "2h4ejtpwdalif:35:22",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><span>`);\nexports.default = ($splice0, $splice1) => () => {\n    const [asked, setAsked] = $splice0().createSignal(0);\n    return (() => {\n        var _el$ = _tmpl$(), _el$2 = _el$.firstChild;\n        (0, web_3.insert)(_el$2, () => "asked " + asked());\n        (0, web_3.insert)(_el$, () => ($WaitingList => (0, web_2.createComponent)($WaitingList, {\n            more: () => {\n                setAsked(asked() + 1);\n                return asked() < 5;\n            }\n        }))($splice1()), null);\n        return _el$;\n    })();\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAkCyB,CAAAA,QAAA,EAAAC,QAAA;IACvB,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGH,QAAA,EAAM,CAACI,YAAY,CAAC,CAAC,CAAC;IAEhD;QAAA,IAAAC,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA;QAAAC,gBAAA,EAAAF,KAAA,QAEW,QAAQ,GAAGL,KAAK,EAAE;QAAAO,gBAAA,EAAAJ,IAAA,QACzB,CAAAK,YAAA,IAAAC,yBAAA,EAACD,YAAY;YACXE,IAAI,EAAEA,GAAA;gBACJT,QAAQ,CAACD,KAAK,EAAE,GAAG,CAAC,CAAC;gBACrB,OAAOA,KAAK,EAAE,GAAG,CAAC;YACpB;SAAC,CACD,EALDD,QAAA,EAAY,CAMf;QAAA,OAAAI,IAAA;IAAA;AAEJ,CAAC","names":["$splice0","$splice1","asked","setAsked","createSignal","_el$","_tmpl$","_el$2","firstChild","_$insert","$WaitingList","_$createComponent","more"],"ignoreList":[],"sources":["render/for-builds-once.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_4 = {
  id: "2h4ejtpwdalif:52:41",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($ForBuildsOnce => (0, web_1.createComponent)($ForBuildsOnce, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAmD4CA,QAAA,KAAAC,cAAA,IAAAC,yBAAA,EAACD,cAAc,KAAG,EAAjBD,QAAA,EAAc,CAAG","names":["$splice0","$ForBuildsOnce","_$createComponent"],"ignoreList":[],"sources":["render/for-builds-once.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_5 = {
  id: "2h4ejtpwdalif:59:54",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($ForBuildsOnce => (0, web_1.createComponent)($ForBuildsOnce, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBA0DyDA,QAAA,KAAAC,cAAA,IAAAC,yBAAA,EAACD,cAAc,KAAG,EAAjBD,QAAA,EAAc,CAAG","names":["$splice0","$ForBuildsOnce","_$createComponent"],"ignoreList":[],"sources":["render/for-builds-once.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const Solid = cs.create($module_1, []);
// The same claim as `evaluateBuildsOnce`, with no bundle in it.
//
// A component is built once, however what it drew changes afterwards. `<For />`
// answers with a way of asking, the way a drawn bundle does, so if the fault
// were the drawn bundle's this would be untouched — and it is not.
//
// `asked` is the page's, so it survives a rebuild and counts them, and it ends
// one: once it stops saying yes, nothing is written and nothing runs again.
const answerItems = ["one", "two"];
const WaitingList = cs.create($module_2, [Solid, answerItems, Solid]);
const ForBuildsOnce = cs.create($module_3, [Solid, WaitingList]);
it("forBuildsOnce", async (t) => {
  await snapshotCase(t, "forBuildsOnce", cs.create($module_4, [ForBuildsOnce]));
});
describe("a component that draws a list", () => {
  // The same claim with no bundle in it: `<For />` answers with a way of asking
  // too, so a fault in what draws a bundle would leave this alone.
  it("is built once, and draws what arrives", async () => {
    const { container } = render(
      await evaluate(() => cs.create($module_5, [ForBuildsOnce])),
    );
    assert.ok(screen.getByText("asked 0"));
    await settled();
    assert.equal(container.querySelectorAll("em").length, 2);
    assert.ok(
      screen.queryByText("asked 1"),
      "the component was built again for what it drew",
    );
  });
});
