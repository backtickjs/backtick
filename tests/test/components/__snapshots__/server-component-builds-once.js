import { jsx as _jsx } from "@backtickjs/jsx-solid/jsx-runtime";
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "3lfahx5l0w7wr:7:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAMiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["components/server-component-builds-once.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "3lfahx5l0w7wr:14:9",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<em>`);\nexports.default = ($splice0, $splice1) => (() => {\n    const [shown, setShown] = $splice0().createSignal(false);\n    const started = window.setTimeout(() => {\n        if ($splice1()()) {\n            setShown(true);\n        }\n    }, 0);\n    const read = shown();\n    return (() => {\n        var _el$ = _tmpl$();\n        (0, web_2.insert)(_el$, "read " + read);\n        return _el$;\n    })();\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBAaY,CAAAA,QAAA,EAAAC,QAAA,MAAC;IACT,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGH,QAAA,EAAM,CAACI,YAAY,CAAC,KAAK,CAAC;IAEpD,MAAMC,OAAO,GAAGC,MAAM,CAACC,UAAU,CAAC;QAChC,IAAIN,QAAA,EAAM,EAAE,EAAE;YACZE,QAAQ,CAAC,IAAI,CAAC;QAChB;IACF,CAAC,EAAE,CAAC,CAAC;IAEL,MAAMK,IAAI,GAAGN,KAAK,EAAE;IACpB;QAAA,IAAAO,IAAA,GAAAC,MAAA;QAAAC,gBAAA,EAAAF,IAAA,EAAY,OAAO,GAAGD,IAAI;QAAA,OAAAC,IAAA;IAAA;AAC5B,CAAC,GAAG","names":["$splice0","$splice1","shown","setShown","createSignal","started","window","setTimeout","read","_el$","_tmpl$","_$insert"],"ignoreList":[],"sources":["components/server-component-builds-once.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_3 = {
  id: "3lfahx5l0w7wr:28:13",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><span></span><section>`);\nexports.default = ($splice0, $splice1) => (() => {\n    const [builds, setBuilds] = $splice0().createSignal(0);\n    return (() => {\n        var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling;\n        (0, web_2.insert)(_el$2, () => "builds " + builds());\n        (0, web_2.insert)(_el$3, () => $splice1(builds, setBuilds));\n        return _el$;\n    })();\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBA2BgB,CAAAA,QAAA,EAAAC,QAAA,MAAC;IACf,MAAM,CAACC,MAAM,EAAEC,SAAS,CAAC,GAAGH,QAAA,EAAM,CAACI,YAAY,CAAC,CAAC,CAAC;IAClD;QAAA,IAAAC,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA;QAAAC,gBAAA,EAAAJ,KAAA,QAEW,SAAS,GAAGL,MAAM,EAAE;QAAAS,gBAAA,EAAAF,KAAA,QAEzBR,QAAA,CAAAC,MAAA,EAAAC,SAAA,CAQF;QAAA,OAAAE,IAAA;IAAA;AAGN,CAAC,GAAG","names":["$splice0","$splice1","builds","setBuilds","createSignal","_el$","_tmpl$","_el$2","firstChild","_el$3","nextSibling","_$insert"],"ignoreList":[],"sources":["components/server-component-builds-once.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    {
      kind: "splice",
      bindings: ["builds$3lfahx5l0w7wr$4", "setBuilds$3lfahx5l0w7wr$5"],
    },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_4 = {
  id: "3lfahx5l0w7wr:36:19",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($capture0, $capture1) => () => {\n    $capture0($capture1() + 1);\n    return $capture1() < 5;\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAmCsB,CAAAA,SAAA,EAAAC,SAAA;IACRD,SAAS,CAACC,SAAM,EAAE,GAAG,CAAC,CAAC;IACvB,OAAOA,SAAM,EAAE,GAAG,CAAC;AACrB,CAAC","names":["$capture0","$capture1"],"ignoreList":[],"sources":["components/server-component-builds-once.test.tsx"]}',
  params: [
    { kind: "capture", key: "setBuilds$3lfahx5l0w7wr$5" },
    { kind: "capture", key: "builds$3lfahx5l0w7wr$4" },
  ],
  dependencies: [],
  scope: "module",
};
const Solid = cs.create($module_1, []);
// A server component's script, run where its splice stands, as Solid runs a
// component: untracked. It reads a signal of its own while it sets up, which a
// timer it starts then writes: read where the splice stands, the write would
// build it again, with a signal never written and a timer never fired.
async function Held({ again }) {
  return cs.create($module_2, [Solid, again]);
}
const held = cs.create($module_3, [
  Solid,
  _jsx(Held, { again: cs.create($module_4, []) }),
]);
describe("a server component that reads a signal as it sets up", () => {
  it("is built once", async () => {
    render(await evaluate(() => held));
    await new Promise((settle) => setTimeout(settle, 100));
    assert.ok(screen.getByText("builds 1"));
  });
});
