import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { evaluate } from "../evaluate.ts";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "2whdfsim1z9mv:9:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAQiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["components/client-component-tag.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "2whdfsim1z9mv:13:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<b>`);\nexports.default = () => props => (() => {\n    var _el$ = _tmpl$();\n    (0, web_2.insert)(_el$, () => "badge " + props.n);\n    return _el$;\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBAYiB,MAACA,KAAoB;IAAA,IAAAC,IAAA,GAAAC,MAAA;IAAAC,gBAAA,EAAAF,IAAA,QAAS,QAAQ,GAAGD,KAAK,CAACI,CAAC;IAAA,OAAAH,IAAA;AAAA,IAAK","names":["props","_el$","_tmpl$","_$insert","n"],"ignoreList":[],"sources":["components/client-component-tag.test.tsx"]}',
  params: [],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_3 = {
  id: "2whdfsim1z9mv:15:15",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nconst web_4 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><button>double`);\nexports.default = ($splice0, $splice1, $splice2) => () => {\n    const [scale, setScale] = $splice0().createSignal(1);\n    return (() => {\n        var _el$ = _tmpl$(), _el$2 = _el$.firstChild;\n        (0, web_4.insert)(_el$, () => ($Solid => (0, web_3.createComponent)($Solid.For, {\n            each: [1, 2],\n            children: n => ($Badge => (0, web_3.createComponent)($Badge, {\n                get n() {\n                    return n * scale();\n                }\n            }))($splice2())\n        }))($splice1()), _el$2);\n        _el$2.$$click = () => setScale(scale() * 2);\n        return _el$;\n    })();\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;;kBAckB,CAAAA,QAAA,EAAAC,QAAA,EAAAC,QAAA;IAChB,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGJ,QAAA,EAAM,CAACK,YAAY,CAAC,CAAC,CAAC;IAChD;QAAA,IAAAC,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA;QAAAC,gBAAA,EAAAJ,IAAA,QAEI,CAAAK,MAAA,IAAAC,yBAAA,EAACD,MAAM,CAACE,GAAG;YAACC,IAAI,EAAE,CAAC,CAAC,EAAE,CAAC,CAAC;YAAAC,QAAA,EAAIC,CAAC,IAAK,CAAAC,MAAA,IAAAL,yBAAA,EAACK,MAAM;gBAAA,IAACD,CAACA;oBAAA,OAAEA,CAAC,GAAGb,KAAK,EAAE;gBAAA;aAAA,CAAI,EAAzBD,QAAA,EAAM;SAAmB,CAAc,EAAzED,QAAA,EAAM,CACP,EAAAO,KAAA;QAAAA,KAAA,CAAAU,OAAA,GAAiB,MAAMd,QAAQ,CAACD,KAAK,EAAE,GAAG,CAAC,CAAC;QAAA,OAAAG,IAAA;IAAA;AAGlD,CAAC;AAAAa,wBAAA","names":["$splice0","$splice1","$splice2","scale","setScale","createSignal","_el$","_tmpl$","_el$2","firstChild","_$insert","$Solid","_$createComponent","For","each","children","n","$Badge","$$click","_$delegateEvents"],"ignoreList":[],"sources":["components/client-component-tag.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_4 = {
  id: "2whdfsim1z9mv:26:46",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Badges => (0, web_1.createComponent)($Badges, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAyBiDA,QAAA,KAAAC,OAAA,IAAAC,yBAAA,EAACD,OAAO,KAAG,EAAVD,QAAA,EAAO,CAAG","names":["$splice0","$Badges","_$createComponent"],"ignoreList":[],"sources":["components/client-component-tag.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_5 = {
  id: "2whdfsim1z9mv:31:32",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Badges => (0, web_1.createComponent)($Badges, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBA8BmCA,QAAA,KAAAC,OAAA,IAAAC,yBAAA,EAACD,OAAO,KAAG,EAAVD,QAAA,EAAO,CAAG","names":["$splice0","$Badges","_$createComponent"],"ignoreList":[],"sources":["components/client-component-tag.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const Solid = cs.create($module_1, []);
// A client component defined on the host as a script, and used as a tag in
// another: typed by its own signature, and drawn by the client.
const Badge = cs.create($module_2, []);
const Badges = cs.create($module_3, [Solid, Solid, Badge]);
it("clientComponentTag", async (t) => {
  await snapshotCase(t, "clientComponentTag", cs.create($module_4, [Badges]));
});
describe("a client component defined as a script", () => {
  it("is drawn as a tag, with what the script hands it", async () => {
    render(await evaluate(() => cs.create($module_5, [Badges])));
    assert.ok(screen.getByText("badge 1"));
    assert.ok(screen.getByText("badge 2"));
    await userEvent.click(screen.getByText("double"));
    assert.ok(screen.getByText("badge 2"));
    assert.ok(screen.getByText("badge 4"));
  });
});
