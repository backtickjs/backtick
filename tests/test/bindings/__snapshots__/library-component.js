import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { evaluate } from "../evaluate.ts";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "2dnydpnea67j9:9:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAQiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["bindings/library-component.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "2dnydpnea67j9:10:13",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("acme-ui");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBASgB,MAAAA,OAAO,CAAC,SAAS,CAAC","names":["require"],"ignoreList":[],"sources":["bindings/library-component.test.tsx"]}',
  params: [],
  dependencies: ["acme-ui"],
  scope: "module",
};
const $module_3 = {
  id: "2dnydpnea67j9:14:16",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<span>`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<b>+`);\nexports.default = ($splice0, $splice1) => () => {\n    const [count, setCount] = $splice0().createSignal(0);\n    return ($Acme => (0, web_2.createComponent)($Acme.Button, {\n        variant: "primary",\n        get icon() {\n            return _tmpl$2();\n        },\n        onClick: () => setCount(count() + 1),\n        get children() {\n            var _el$ = _tmpl$();\n            (0, web_3.insert)(_el$, () => "Pressed " + count() + " times");\n            return _el$;\n        }\n    }))($splice1());\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAamB,CAAAA,QAAA,EAAAC,QAAA;IACjB,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGH,QAAA,EAAM,CAACI,YAAY,CAAC,CAAC,CAAC;IAChD,OACE,CAAAC,KAAA,IAAAC,yBAAA,EAACD,KAAK,CAACE,MAAM;QACXC,OAAO;QAAA,IACPC,IAAIA;YAAA,OAAAC,OAAA;QAAA;QACJC,OAAO,EAAEA,GAAA,GAAMR,QAAQ,CAACD,KAAK,EAAE,GAAG,CAAC,CAAC;QAAA,IAAAU;YAAA,IAAAC,IAAA,GAAAC,MAAA;YAAAC,gBAAA,EAAAF,IAAA,QAE7B,UAAU,GAAGX,KAAK,EAAE,GAAG,QAAQ;YAAA,OAAAW,IAAA;QAAA;KAAA,CACzB,EANdZ,QAAA,EAAK,CAMS;AAEnB,CAAC","names":["$splice0","$splice1","count","setCount","createSignal","$Acme","_$createComponent","Button","variant","icon","_tmpl$2","onClick","children","_el$","_tmpl$","_$insert"],"ignoreList":[],"sources":["bindings/library-component.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_4 = {
  id: "2dnydpnea67j9:28:28",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Acme => (0, web_1.createComponent)($Acme.Button, {\n    variant: "large",\n    onClick: () => { },\n    children: "Save"\n}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBA2B+BA,QAAA,IAE7B,CAAAC,KAAA,IAAAC,yBAAA,EAACD,KAAK,CAACE,MAAM;IAACC,OAAO;IAASC,OAAO,EAAEA,GAAA,KAAO,CAAC;IAAAC,QAAA;CAAA,CAEhC,EAFdN,QAAA,EAAK,CAGP","names":["$splice0","$Acme","_$createComponent","Button","variant","onClick","children"],"ignoreList":[],"sources":["bindings/library-component.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_5 = {
  id: "2dnydpnea67j9:36:23",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Acme => (0, web_1.createComponent)($Acme.Link, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAmC0BA,QAAA,IAExB,CAAAC,KAAA,IAAAC,yBAAA,EAACD,KAAK,CAACE,IAAI,KAAG,EAAbH,QAAA,EAAK,CACP","names":["$splice0","$Acme","_$createComponent","Link"],"ignoreList":[],"sources":["bindings/library-component.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_6 = {
  id: "2dnydpnea67j9:42:44",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Counter => (0, web_1.createComponent)($Counter, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAyC+CA,QAAA,KAAAC,QAAA,IAAAC,yBAAA,EAACD,QAAQ,KAAG,EAAXD,QAAA,EAAQ,CAAG","names":["$splice0","$Counter","_$createComponent"],"ignoreList":[],"sources":["bindings/library-component.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_7 = {
  id: "2dnydpnea67j9:47:32",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Counter => (0, web_1.createComponent)($Counter, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBA8CmCA,QAAA,KAAAC,QAAA,IAAAC,yBAAA,EAACD,QAAQ,KAAG,EAAXD,QAAA,EAAQ,CAAG","names":["$splice0","$Counter","_$createComponent"],"ignoreList":[],"sources":["bindings/library-component.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const Solid = cs.create($module_1, []);
const Acme = cs.create($module_2, []);
// In a script, the library's component as the library types it: a handler, a
// slot taking script JSX, and children.
const Counter = cs.create($module_3, [Solid, Acme]);
// A prop the library doesn't take a value for, caught as Solid would.
export const wrongVariant = cs.create($module_4, [Acme]);
// A component the library doesn't export, caught at its name.
export const missing = cs.create($module_5, [Acme]);
it("libraryComponent", async (t) => {
  await snapshotCase(t, "libraryComponent", cs.create($module_6, [Counter]));
});
describe("a library component in a script", () => {
  it("draws its slot and children, and calls the handler", async () => {
    render(await evaluate(() => cs.create($module_7, [Counter])));
    const button = screen.getByRole("button");
    assert.equal(button.className, "primary");
    assert.equal(button.querySelector("b")?.textContent, "+");
    assert.ok(screen.getByText("Pressed 0 times"));
    await userEvent.click(button);
    assert.ok(screen.getByText("Pressed 1 times"));
  });
});
