import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { evaluate } from "../evaluate.ts";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "2r46fw35542se:9:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    For: require("solid-js").For,\n    createSignal: require("solid-js").createSignal\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAQmB;IACRA,GAAA,EAAAC,OAAA,aAAAD,GAAA;IAAKE,YAAA,EAAAD,OAAA,aAAAC;CAAA","names":["For","require","createSignal"],"ignoreList":[],"sources":["components/client-component-tag.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "2r46fw35542se:15:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<b>`);\nexports.default = () => props => (() => {\n    var _el$ = _tmpl$();\n    (0, web_2.insert)(_el$, () => "badge " + props.n);\n    return _el$;\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBAciB,MAACA,KAAoB;IAAA,IAAAC,IAAA,GAAAC,MAAA;IAAAC,gBAAA,EAAAF,IAAA,QAAS,QAAQ,GAAGD,KAAK,CAACI,CAAC;IAAA,OAAAH,IAAA;AAAA,IAAK","names":["props","_el$","_tmpl$","_$insert","n"],"ignoreList":[],"sources":["components/client-component-tag.test.tsx"]}',
  params: [],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_3 = {
  id: "2r46fw35542se:17:15",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nconst web_4 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><button>double`);\nexports.default = ($prelude0, $splice1) => {\n    const { createSignal, For } = $prelude0();\n    return () => {\n        const [scale, setScale] = createSignal(1);\n        return (() => {\n            var _el$ = _tmpl$(), _el$2 = _el$.firstChild;\n            (0, web_3.insert)(_el$, (0, web_4.createComponent)(For, {\n                each: [1, 2],\n                children: n => ($Badge => (0, web_4.createComponent)($Badge, {\n                    get n() {\n                        return n * scale();\n                    }\n                }))($splice1())\n            }), _el$2);\n            _el$2.$$click = () => setScale(scale() * 2);\n            return _el$;\n        })();\n    };\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;;kBAgBkB,CAAAA,SAAA,EAAAC,QAAA;;WAAA;QAChB,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGC,YAAY,CAAC,CAAC,CAAC;QACzC;YAAA,IAAAC,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA;YAAAC,gBAAA,EAAAJ,IAAA,EAAAK,yBAAA,EAEKC,GAAG;gBAACC,IAAI,EAAE,CAAC,CAAC,EAAE,CAAC,CAAC;gBAAAC,QAAA,EAAIC,CAAC,IAAK,CAAAC,MAAA,IAAAL,yBAAA,EAACK,MAAM;oBAAA,IAACD,CAACA;wBAAA,OAAEA,CAAC,GAAGZ,KAAK,EAAE;oBAAA;iBAAA,CAAI,EAAzBD,QAAA,EAAM;aAAmB,GAAAM,KAAA;YAAAA,KAAA,CAAAS,OAAA,GACpC,MAAMb,QAAQ,CAACD,KAAK,EAAE,GAAG,CAAC,CAAC;YAAA,OAAAG,IAAA;QAAA;IAGlD,CAAC;CAAA;AAAAY,wBAAA","names":["$prelude0","$splice1","scale","setScale","createSignal","_el$","_tmpl$","_el$2","firstChild","_$insert","_$createComponent","For","each","children","n","$Badge","$$click","_$delegateEvents"],"ignoreList":[],"sources":["components/client-component-tag.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_4 = {
  id: "2r46fw35542se:28:46",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Badges => (0, web_1.createComponent)($Badges, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBA2BiDA,QAAA,KAAAC,OAAA,IAAAC,yBAAA,EAACD,OAAO,KAAG,EAAVD,QAAA,EAAO,CAAG","names":["$splice0","$Badges","_$createComponent"],"ignoreList":[],"sources":["components/client-component-tag.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_5 = {
  id: "2r46fw35542se:33:32",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Badges => (0, web_1.createComponent)($Badges, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAgCmCA,QAAA,KAAAC,OAAA,IAAAC,yBAAA,EAACD,OAAO,KAAG,EAAVD,QAAA,EAAO,CAAG","names":["$splice0","$Badges","_$createComponent"],"ignoreList":[],"sources":["components/client-component-tag.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const cs = prelude.cs;
// A client component defined on the host as a script, and used as a tag in
// another: typed by its own signature, and drawn by the client.
const Badge = cs.create($module_2, []);
const Badges = cs.create($module_3, [$prelude_1, Badge]);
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
