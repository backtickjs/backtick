import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { snapshotCase } from "../snapshotCase.ts";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "2vcj5hfwrnxsb:9:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createSignal: require("solid-js").createSignal\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAQmB;IACRA,YAAA,EAAAC,OAAA,aAAAD;CAAA","names":["createSignal","require"],"ignoreList":[],"sources":["components/pressable.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "2vcj5hfwrnxsb:19:12",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nconst web_4 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<button id=row style=display:flex;gap:8px><span style=font-weight:700></span><span>`);\nexports.default = $prelude0 => {\n    const { createSignal } = $prelude0();\n    return () => {\n        const [count, setCount] = createSignal(0);\n        return (() => {\n            var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling;\n            _el$.$$click = () => setCount(count() + 1);\n            (0, web_3.insert)(_el$2, () => count() > 0 ? "\u2611" : "\u2610");\n            (0, web_3.insert)(_el$3, () => "pressed " + count() + " times");\n            return _el$;\n        })();\n    };\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;;kBAkBeA,SAAA;;WAAA;QACb,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGC,YAAY,CAAC,CAAC,CAAC;QACzC;YAAA,IAAAC,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA;YAAAL,IAAA,CAAAM,OAAA,GAIa,MAAMR,QAAQ,CAACD,KAAK,EAAE,GAAG,CAAC,CAAC;YAAAU,gBAAA,EAAAL,KAAA,QAEJL,KAAK,EAAE,GAAG,CAAC,GAAG,GAAG,GAAG,GAAG;YAAAU,gBAAA,EAAAH,KAAA,QAChD,UAAU,GAAGP,KAAK,EAAE,GAAG,QAAQ;YAAA,OAAAG,IAAA;QAAA;IAG5C,CAAC;CAAA;AAAAQ,wBAAA","names":["$prelude0","count","setCount","createSignal","_el$","_tmpl$","_el$2","firstChild","_el$3","nextSibling","$$click","_$insert","_$delegateEvents"],"ignoreList":[],"sources":["components/pressable.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_3 = {
  id: "2vcj5hfwrnxsb:35:32",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Row => (0, web_1.createComponent)($Row, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAkCmCA,QAAA,KAAAC,IAAA,IAAAC,yBAAA,EAACD,IAAI,KAAG,EAAPD,QAAA,EAAI,CAAG","names":["$splice0","$Row","_$createComponent"],"ignoreList":[],"sources":["components/pressable.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_4 = {
  id: "2vcj5hfwrnxsb:41:32",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Row => (0, web_1.createComponent)($Row, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAwCmCA,QAAA,KAAAC,IAAA,IAAAC,yBAAA,EAACD,IAAI,KAAG,EAAPD,QAAA,EAAI,CAAG","names":["$splice0","$Row","_$createComponent"],"ignoreList":[],"sources":["components/pressable.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_5 = {
  id: "2vcj5hfwrnxsb:48:33",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Row => (0, web_1.createComponent)($Row, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBA+CoCA,QAAA,KAAAC,IAAA,IAAAC,yBAAA,EAACD,IAAI,KAAG,EAAPD,QAAA,EAAI,CAAG","names":["$splice0","$Row","_$createComponent"],"ignoreList":[],"sources":["components/pressable.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const cs = prelude.cs;
// A drawing read the way Testing Library reads one: by role and by text, with
// a click a user would make.
// `Pressable` is the row that responds as one thing: `View` lays children out
// and `Text` takes a press, and this takes both — so a checkbox and a label are
// one tap target while staying separately styled.
const Row = cs.create($module_2, [$prelude_1]);
describe("screen", () => {
  it("increments the counter", async () => {
    render(await evaluate(() => cs.create($module_3, [Row])));
    await userEvent.click(screen.getByRole("button", { name: /pressed/ }));
    assert.ok(screen.getByText("pressed 1 times"));
  });
  it("reads a fresh page in each test", async () => {
    render(await evaluate(() => cs.create($module_4, [Row])));
    assert.ok(screen.getByText("pressed 0 times"));
  });
});
describe("what each case compiles and bundles to", () => {
  it("Row", async (t) => {
    await snapshotCase(t, "Row", cs.create($module_5, [Row]));
  });
});
