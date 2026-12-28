import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { evaluate } from "../evaluate.ts";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "30pwgh85ba9st:9:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createSignal: require("solid-js").createSignal,\n    Acme: require("acme-ui"),\n    Button: require("acme-ui").Button\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAQmB;IACRA,YAAA,EAAAC,OAAA,aAAAD,YAAA;IACGE,IAAA,EAAAD,OAAA;IACHE,MAAA,EAAAF,OAAA,YAAAE;CAAA","names":["createSignal","require","Acme","Button"],"ignoreList":[],"sources":["bindings/library-component.test.tsx"]}',
  params: [],
  dependencies: ["solid-js", "acme-ui"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "30pwgh85ba9st:17:16",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<span>`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<b>+`);\nexports.default = $prelude0 => {\n    const { createSignal, Button } = $prelude0();\n    return () => {\n        const [count, setCount] = createSignal(0);\n        return (0, web_2.createComponent)(Button, {\n            variant: "primary",\n            get icon() {\n                return _tmpl$2();\n            },\n            onClick: () => setCount(count() + 1),\n            get children() {\n                var _el$ = _tmpl$();\n                (0, web_3.insert)(_el$, () => "Pressed " + count() + " times");\n                return _el$;\n            }\n        });\n    };\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAgBmBA,SAAA;;WAAA;QACjB,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGC,YAAY,CAAC,CAAC,CAAC;QACzC,OAAAC,yBAAA,EACGC,MAAM;YACLC,OAAO;YAAA,IACPC,IAAIA;gBAAA,OAAAC,OAAA;YAAA;YACJC,OAAO,EAAEA,GAAA,GAAMP,QAAQ,CAACD,KAAK,EAAE,GAAG,CAAC,CAAC;YAAA,IAAAS;gBAAA,IAAAC,IAAA,GAAAC,MAAA;gBAAAC,gBAAA,EAAAF,IAAA,QAE7B,UAAU,GAAGV,KAAK,EAAE,GAAG,QAAQ;gBAAA,OAAAU,IAAA;YAAA;SAAA;IAG5C,CAAC;CAAA","names":["$prelude0","count","setCount","createSignal","_$createComponent","Button","variant","icon","_tmpl$2","onClick","children","_el$","_tmpl$","_$insert"],"ignoreList":[],"sources":["bindings/library-component.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_3 = {
  id: "30pwgh85ba9st:31:28",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $prelude0 => {\n    const { Button } = $prelude0();\n    return (0, web_1.createComponent)(Button, {\n        variant: "large",\n        onClick: () => { },\n        children: "Save"\n    });\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBA8B+BA,SAAA;;sCAE5BC,MAAM;QAACC,OAAO;QAASC,OAAO,EAAEA,GAAA,KAAO,CAAC;QAAAC,QAAA;KAAA;CAG1C","names":["$prelude0","Button","variant","onClick","children"],"ignoreList":[],"sources":["bindings/library-component.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_4 = {
  id: "30pwgh85ba9st:39:23",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $prelude0 => {\n    const { Acme } = $prelude0();\n    return (0, web_1.createComponent)(Acme.Link, {});\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAsC0BA,SAAA;;sCAEvBC,IAAI,CAACC,IAAI;CACX","names":["$prelude0","Acme","Link"],"ignoreList":[],"sources":["bindings/library-component.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_5 = {
  id: "30pwgh85ba9st:45:44",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Counter => (0, web_1.createComponent)($Counter, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBA4C+CA,QAAA,KAAAC,QAAA,IAAAC,yBAAA,EAACD,QAAQ,KAAG,EAAXD,QAAA,EAAQ,CAAG","names":["$splice0","$Counter","_$createComponent"],"ignoreList":[],"sources":["bindings/library-component.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_6 = {
  id: "30pwgh85ba9st:50:32",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Counter => (0, web_1.createComponent)($Counter, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAiDmCA,QAAA,KAAAC,QAAA,IAAAC,yBAAA,EAACD,QAAQ,KAAG,EAAXD,QAAA,EAAQ,CAAG","names":["$splice0","$Counter","_$createComponent"],"ignoreList":[],"sources":["bindings/library-component.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const cs = prelude.cs;
// In a script, the library's component as the library types it: a handler, a
// slot taking script JSX, and children.
const Counter = cs.create($module_2, [$prelude_1]);
// A prop the library doesn't take a value for, caught as Solid would.
export const wrongVariant = cs.create($module_3, [$prelude_1]);
// A component the library doesn't export, caught at its name.
export const missing = cs.create($module_4, [$prelude_1]);
it("libraryComponent", async (t) => {
  await snapshotCase(t, "libraryComponent", cs.create($module_5, [Counter]));
});
describe("a library component in a script", () => {
  it("draws its slot and children, and calls the handler", async () => {
    render(await evaluate(() => cs.create($module_6, [Counter])));
    const button = screen.getByRole("button");
    assert.equal(button.className, "primary");
    assert.equal(button.querySelector("b")?.textContent, "+");
    assert.ok(screen.getByText("Pressed 0 times"));
    await userEvent.click(button);
    assert.ok(screen.getByText("Pressed 1 times"));
  });
});
