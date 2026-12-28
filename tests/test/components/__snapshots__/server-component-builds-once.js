import { jsx as _jsx } from "@backtickjs/jsx-solid/jsx-runtime";
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "2buf6v244gfow:7:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createSignal: require("solid-js").createSignal\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAMmB;IACRA,YAAA,EAAAC,OAAA,aAAAD;CAAA","names":["createSignal","require"],"ignoreList":[],"sources":["components/server-component-builds-once.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "2buf6v244gfow:16:9",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<em>`);\nexports.default = ($prelude0, $splice1) => {\n    const { createSignal } = $prelude0();\n    return (() => {\n        const [shown, setShown] = createSignal(false);\n        const started = window.setTimeout(() => {\n            if ($splice1()()) {\n                setShown(true);\n            }\n        }, 0);\n        const read = shown();\n        return (() => {\n            var _el$ = _tmpl$();\n            (0, web_2.insert)(_el$, "read " + read);\n            return _el$;\n        })();\n    })();\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBAeY,CAAAA,SAAA,EAAAC,QAAA;;WAAA,CAAC;QACT,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGC,YAAY,CAAC,KAAK,CAAC;QAE7C,MAAMC,OAAO,GAAGC,MAAM,CAACC,UAAU,CAAC;YAChC,IAAIN,QAAA,EAAM,EAAE,EAAE;gBACZE,QAAQ,CAAC,IAAI,CAAC;YAChB;QACF,CAAC,EAAE,CAAC,CAAC;QAEL,MAAMK,IAAI,GAAGN,KAAK,EAAE;QACpB;YAAA,IAAAO,IAAA,GAAAC,MAAA;YAAAC,gBAAA,EAAAF,IAAA,EAAY,OAAO,GAAGD,IAAI;YAAA,OAAAC,IAAA;QAAA;IAC5B,CAAC,GAAG;CAAA","names":["$prelude0","$splice1","shown","setShown","createSignal","started","window","setTimeout","read","_el$","_tmpl$","_$insert"],"ignoreList":[],"sources":["components/server-component-builds-once.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_3 = {
  id: "2buf6v244gfow:30:13",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><span></span><section>`);\nexports.default = ($prelude0, $splice1) => {\n    const { createSignal } = $prelude0();\n    return (() => {\n        const [builds, setBuilds] = createSignal(0);\n        return (() => {\n            var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling;\n            (0, web_2.insert)(_el$2, () => "builds " + builds());\n            (0, web_2.insert)(_el$3, () => $splice1(builds, setBuilds));\n            return _el$;\n        })();\n    })();\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBA6BgB,CAAAA,SAAA,EAAAC,QAAA;;WAAA,CAAC;QACf,MAAM,CAACC,MAAM,EAAEC,SAAS,CAAC,GAAGC,YAAY,CAAC,CAAC,CAAC;QAC3C;YAAA,IAAAC,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA;YAAAC,gBAAA,EAAAJ,KAAA,QAEW,SAAS,GAAGL,MAAM,EAAE;YAAAS,gBAAA,EAAAF,KAAA,QAEzBR,QAAA,CAAAC,MAAA,EAAAC,SAAA,CAQF;YAAA,OAAAE,IAAA;QAAA;IAGN,CAAC,GAAG;CAAA","names":["$prelude0","$splice1","builds","setBuilds","createSignal","_el$","_tmpl$","_el$2","firstChild","_el$3","nextSibling","_$insert"],"ignoreList":[],"sources":["components/server-component-builds-once.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    {
      kind: "splice",
      bindings: ["builds$2buf6v244gfow$4", "setBuilds$2buf6v244gfow$5"],
    },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_4 = {
  id: "2buf6v244gfow:38:19",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($capture0, $capture1) => () => {\n    $capture0($capture1() + 1);\n    return $capture1() < 5;\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAqCsB,CAAAA,SAAA,EAAAC,SAAA;IACRD,SAAS,CAACC,SAAM,EAAE,GAAG,CAAC,CAAC;IACvB,OAAOA,SAAM,EAAE,GAAG,CAAC;AACrB,CAAC","names":["$capture0","$capture1"],"ignoreList":[],"sources":["components/server-component-builds-once.test.tsx"]}',
  params: [
    { kind: "capture", key: "setBuilds$2buf6v244gfow$5" },
    { kind: "capture", key: "builds$2buf6v244gfow$4" },
  ],
  dependencies: [],
  scope: "module",
};
const cs = prelude.cs;
// A server component's script, run where its splice stands, as Solid runs a
// component: untracked. It reads a signal of its own while it sets up, which a
// timer it starts then writes: read where the splice stands, the write would
// build it again, with a signal never written and a timer never fired.
async function Held({ again }) {
  return cs.create($module_2, [$prelude_1, again]);
}
const held = cs.create($module_3, [
  $prelude_1,
  _jsx(Held, { again: cs.create($module_4, []) }),
]);
describe("a server component that reads a signal as it sets up", () => {
  it("is built once", async () => {
    render(await evaluate(() => held));
    await new Promise((settle) => setTimeout(settle, 100));
    assert.ok(screen.getByText("builds 1"));
  });
});
