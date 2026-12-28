import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { snapshotCase } from "../snapshotCase.ts";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "3kfzxnovae8ha:8:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createSignal: require("solid-js").createSignal\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAOmB;IACRA,YAAA,EAAAC,OAAA,aAAAD;CAAA","names":["createSignal","require"],"ignoreList":[],"sources":["render/conditional-drawing.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "3kfzxnovae8ha:33:13",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<em>shown`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<i>waiting`);\nexports.default = $prelude0 => {\n    const { createSignal } = $prelude0();\n    return props => {\n        const [shown, setShown] = createSignal(false);\n        const started = window.setTimeout(() => {\n            if (props.again()) {\n                setShown(true);\n            }\n        }, 0);\n        return (0, web_2.memo)(() => (0, web_2.memo)(() => !!shown())() ? _tmpl$() : _tmpl$2());\n    };\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBAgCgBA,SAAA;;WAACC,KAA+B;QAC9C,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGC,YAAY,CAAC,KAAK,CAAC;QAE7C,MAAMC,OAAO,GAAGC,MAAM,CAACC,UAAU,CAAC;YAChC,IAAIN,KAAK,CAACO,KAAK,EAAE,EAAE;gBACjBL,QAAQ,CAAC,IAAI,CAAC;YAChB;QACF,CAAC,EAAE,CAAC,CAAC;QAEL,OAAAM,cAAA,QAAUA,cAAA,UAAAP,KAAK,EAAE,MAAAQ,MAAA,KAAAC,OAAA,EAAkC;IACrD,CAAC;CAAA","names":["$prelude0","props","shown","setShown","createSignal","started","window","setTimeout","again","_$memo","_tmpl$","_tmpl$2"],"ignoreList":[],"sources":["render/conditional-drawing.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_3 = {
  id: "3kfzxnovae8ha:45:27",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><span></span><section>`);\nexports.default = ($prelude0, $splice1) => {\n    const { createSignal } = $prelude0();\n    return () => {\n        const [builds, setBuilds] = createSignal(0);\n        return (() => {\n            var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling;\n            (0, web_3.insert)(_el$2, () => "builds " + builds());\n            (0, web_3.insert)(_el$3, () => ($Held => (0, web_2.createComponent)($Held, {\n                again: () => {\n                    setBuilds(builds() + 1);\n                    return builds() < 5;\n                }\n            }))($splice1()));\n            return _el$;\n        })();\n    };\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBA4C8B,CAAAA,SAAA,EAAAC,QAAA;;WAAA;QAC5B,MAAM,CAACC,MAAM,EAAEC,SAAS,CAAC,GAAGC,YAAY,CAAC,CAAC,CAAC;QAE3C;YAAA,IAAAC,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA;YAAAC,gBAAA,EAAAJ,KAAA,QAEW,SAAS,GAAGL,MAAM,EAAE;YAAAS,gBAAA,EAAAF,KAAA,QAEzB,CAAAG,KAAA,IAAAC,yBAAA,EAACD,KAAK;gBACJE,KAAK,EAAEA,GAAA;oBACLX,SAAS,CAACD,MAAM,EAAE,GAAG,CAAC,CAAC;oBACvB,OAAOA,MAAM,EAAE,GAAG,CAAC;gBACrB;aAAC,CACD,EALDD,QAAA,EAAK,CAMR;YAAA,OAAAI,IAAA;QAAA;IAGN,CAAC;CAAA","names":["$prelude0","$splice1","builds","setBuilds","createSignal","_el$","_tmpl$","_el$2","firstChild","_el$3","nextSibling","_$insert","$Held","_$createComponent","again"],"ignoreList":[],"sources":["render/conditional-drawing.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_4 = {
  id: "3kfzxnovae8ha:65:32",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($ConditionalDrawing => (0, web_1.createComponent)($ConditionalDrawing, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAgEmCA,QAAA,KAAAC,mBAAA,IAAAC,yBAAA,EAACD,mBAAmB,KAAG,EAAtBD,QAAA,EAAmB,CAAG","names":["$splice0","$ConditionalDrawing","_$createComponent"],"ignoreList":[],"sources":["render/conditional-drawing.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_5 = {
  id: "3kfzxnovae8ha:90:48",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($ConditionalDrawing => (0, web_1.createComponent)($ConditionalDrawing, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAyFmDA,QAAA,KAAAC,mBAAA,IAAAC,yBAAA,EAACD,mBAAmB,KAAG,EAAtBD,QAAA,EAAmB,CAAG","names":["$splice0","$ConditionalDrawing","_$createComponent"],"ignoreList":[],"sources":["render/conditional-drawing.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const cs = prelude.cs;
// A block whose drawing is a conditional, and a write that answers it.
//
// Two claims, because a fix that only meets one is worse than none: the
// component is built once, and what it draws changes. Stopping the rebuild by
// never running the block again would pass the first and leave the page on the
// branch it started with.
// A component whose whole drawing is a conditional on a signal of its own, which
// something writes once from outside the block.
//
// The fragment is what makes this work, and it is why a drawing answers with an
// element: a conditional standing at a block's root has nowhere to be watched,
// so `insert` reads it inside the computation it makes — and the write that
// answers the condition re-runs that computation, which is this component
// again, with a signal that has never been written and a timer that has never
// fired. Under `<>` the conditional is a child, and a child position owns a
// computation of its own.
//
// `builds` is the page's, so it survives a rebuild and counts them. It also
// ends one: once it stops saying yes, nothing is written and nothing runs
// again. Without that, this case does not stop.
const Held = cs.create($module_2, [$prelude_1]);
const ConditionalDrawing = cs.create($module_3, [$prelude_1, Held]);
describe("a component whose drawing is a conditional", () => {
  it("is built once, and draws the branch the write chose", async () => {
    render(await evaluate(() => cs.create($module_4, [ConditionalDrawing])));
    // Nothing has answered the condition yet: the count is of blocks that have
    // reached their timer, and the first has not.
    assert.ok(screen.getByText("builds 0"));
    assert.ok(screen.getByText("waiting"));
    // Long enough for the timer the component set, and for a component built
    // again to have set another.
    await new Promise((settle) => setTimeout(settle, 100));
    assert.ok(
      screen.queryByText("builds 1"),
      "the component was built again for what it drew",
    );
    assert.ok(
      screen.queryByText("shown"),
      "the conditional did not draw the branch the write chose",
    );
    assert.equal(screen.queryByText("waiting"), null);
  });
});
describe("what each case compiles and bundles to", () => {
  it("conditionalDrawing", async (t) => {
    await snapshotCase(
      t,
      "conditionalDrawing",
      cs.create($module_5, [ConditionalDrawing]),
    );
  });
});
