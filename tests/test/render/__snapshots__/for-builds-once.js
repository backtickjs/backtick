import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { snapshotCase } from "../snapshotCase.ts";
import { settled } from "./dom.ts";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "ianosg2tiodu:9:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    For: require("solid-js").For,\n    createSignal: require("solid-js").createSignal\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAQmB;IACRA,GAAA,EAAAC,OAAA,aAAAD,GAAA;IAAKE,YAAA,EAAAD,OAAA,aAAAC;CAAA","names":["For","require","createSignal"],"ignoreList":[],"sources":["render/for-builds-once.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "ianosg2tiodu:23:20",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<em>`);\nexports.default = ($prelude0, $splice1) => {\n    const { createSignal, For } = $prelude0();\n    return props => {\n        const [items, setItems] = createSignal([]);\n        const started = window.setTimeout(() => {\n            if (props.more()) {\n                setItems($splice1());\n            }\n        }, 0);\n        return (0, web_3.createComponent)(For, {\n            get each() {\n                return items();\n            },\n            children: item => (() => {\n                var _el$ = _tmpl$();\n                (0, web_2.insert)(_el$, item);\n                return _el$;\n            })()\n        });\n    };\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAsBuB,CAAAA,SAAA,EAAAC,QAAA;;WAACC,KAA8B;QACpD,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGC,YAAY,CAAW,EAAE,CAAC;QAEpD,MAAMC,OAAO,GAAGC,MAAM,CAACC,UAAU,CAAC;YAChC,IAAIN,KAAK,CAACO,IAAI,EAAE,EAAE;gBAChBL,QAAQ,CAACH,QAAA,EAAY,CAAC;YACxB;QACF,CAAC,EAAE,CAAC,CAAC;QAEL,OAAAS,yBAAA,EAAQC,GAAG;YAAA,IAACC,IAAIA;gBAAA,OAAET,KAAK,EAAE;YAAA;YAAAU,QAAA,EAAIC,IAAY;gBAAA,IAAAC,IAAA,GAAAC,MAAA;gBAAAC,gBAAA,EAAAF,IAAA,EAAUD,IAAI;gBAAA,OAAAC,IAAA;YAAA;SAAM;IAC/D,CAAC;CAAA","names":["$prelude0","$splice1","props","items","setItems","createSignal","started","window","setTimeout","more","_$createComponent","For","each","children","item","_el$","_tmpl$","_$insert"],"ignoreList":[],"sources":["render/for-builds-once.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_3 = {
  id: "ianosg2tiodu:35:22",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><span>`);\nexports.default = ($prelude0, $splice1) => {\n    const { createSignal } = $prelude0();\n    return () => {\n        const [asked, setAsked] = createSignal(0);\n        return (() => {\n            var _el$ = _tmpl$(), _el$2 = _el$.firstChild;\n            (0, web_3.insert)(_el$2, () => "asked " + asked());\n            (0, web_3.insert)(_el$, () => ($WaitingList => (0, web_2.createComponent)($WaitingList, {\n                more: () => {\n                    setAsked(asked() + 1);\n                    return asked() < 5;\n                }\n            }))($splice1()), null);\n            return _el$;\n        })();\n    };\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAkCyB,CAAAA,SAAA,EAAAC,QAAA;;WAAA;QACvB,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGC,YAAY,CAAC,CAAC,CAAC;QAEzC;YAAA,IAAAC,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA;YAAAC,gBAAA,EAAAF,KAAA,QAEW,QAAQ,GAAGL,KAAK,EAAE;YAAAO,gBAAA,EAAAJ,IAAA,QACzB,CAAAK,YAAA,IAAAC,yBAAA,EAACD,YAAY;gBACXE,IAAI,EAAEA,GAAA;oBACJT,QAAQ,CAACD,KAAK,EAAE,GAAG,CAAC,CAAC;oBACrB,OAAOA,KAAK,EAAE,GAAG,CAAC;gBACpB;aAAC,CACD,EALDD,QAAA,EAAY,CAMf;YAAA,OAAAI,IAAA;QAAA;IAEJ,CAAC;CAAA","names":["$prelude0","$splice1","asked","setAsked","createSignal","_el$","_tmpl$","_el$2","firstChild","_$insert","$WaitingList","_$createComponent","more"],"ignoreList":[],"sources":["render/for-builds-once.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_4 = {
  id: "ianosg2tiodu:52:41",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($ForBuildsOnce => (0, web_1.createComponent)($ForBuildsOnce, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAmD4CA,QAAA,KAAAC,cAAA,IAAAC,yBAAA,EAACD,cAAc,KAAG,EAAjBD,QAAA,EAAc,CAAG","names":["$splice0","$ForBuildsOnce","_$createComponent"],"ignoreList":[],"sources":["render/for-builds-once.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_5 = {
  id: "ianosg2tiodu:59:54",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($ForBuildsOnce => (0, web_1.createComponent)($ForBuildsOnce, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBA0DyDA,QAAA,KAAAC,cAAA,IAAAC,yBAAA,EAACD,cAAc,KAAG,EAAjBD,QAAA,EAAc,CAAG","names":["$splice0","$ForBuildsOnce","_$createComponent"],"ignoreList":[],"sources":["render/for-builds-once.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const cs = prelude.cs;
// The same claim as `evaluateBuildsOnce`, with no bundle in it.
//
// A component is built once, however what it drew changes afterwards. `<For />`
// answers with a way of asking, the way a drawn bundle does, so if the fault
// were the drawn bundle's this would be untouched — and it is not.
//
// `asked` is the page's, so it survives a rebuild and counts them, and it ends
// one: once it stops saying yes, nothing is written and nothing runs again.
const answerItems = ["one", "two"];
const WaitingList = cs.create($module_2, [$prelude_1, answerItems]);
const ForBuildsOnce = cs.create($module_3, [$prelude_1, WaitingList]);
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
