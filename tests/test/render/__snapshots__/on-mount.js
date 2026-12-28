import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "1bok5fprjvdem:8:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAOiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["render/on-mount.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "1bok5fprjvdem:29:6",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<p>`);\nexports.default = ($splice0, $splice1) => () => {\n    const [count, setCount] = $splice0().createSignal(0);\n    $splice1().onMount(() => {\n        window.console.log();\n        setCount(count() + 1);\n    });\n    return (() => {\n        var _el$ = _tmpl$();\n        (0, web_2.insert)(_el$, () => "mounted " + count());\n        return _el$;\n    })();\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBA4BS,CAAAA,QAAA,EAAAC,QAAA;IACD,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGH,QAAA,EAAM,CAACI,YAAY,CAAC,CAAC,CAAC;IAChDH,QAAA,EAAM,CAACI,OAAO,CAAC;QACbC,MAAM,CAACC,OAAO,CAACC,GAAG,EAAE;QACpBL,QAAQ,CAACD,KAAK,EAAE,GAAG,CAAC,CAAC;IACvB,CAAC,CAAC;IACF;QAAA,IAAAO,IAAA,GAAAC,MAAA;QAAAC,gBAAA,EAAAF,IAAA,QAAW,UAAU,GAAGP,KAAK,EAAE;QAAA,OAAAO,IAAA;IAAA;AACjC,CAAC","names":["$splice0","$splice1","count","setCount","createSignal","onMount","window","console","log","_el$","_tmpl$","_$insert"],"ignoreList":[],"sources":["render/on-mount.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_3 = {
  id: "1bok5fprjvdem:46:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<button>`);\nexports.default = ($splice0, $splice1) => () => {\n    const [said, setSaid] = $splice0().createSignal("not yet");\n    return (() => {\n        var _el$ = _tmpl$();\n        _el$.$$click = () => $splice1().onMount(() => setSaid("ran"));\n        (0, web_3.insert)(_el$, said);\n        return _el$;\n    })();\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBA6CW,CAAAA,QAAA,EAAAC,QAAA;IACD,MAAM,CAACC,IAAI,EAAEC,OAAO,CAAC,GAAGH,QAAA,EAAM,CAACI,YAAY,CAAC,SAAS,CAAC;IACtD;QAAA,IAAAC,IAAA,GAAAC,MAAA;QAAAD,IAAA,CAAAE,OAAA,GACmB,MAAMN,QAAA,EAAM,CAACO,OAAO,CAAC,MAAML,OAAO,CAAC,KAAK,CAAC,CAAC;QAAAM,gBAAA,EAAAJ,IAAA,EACxDH,IAAI;QAAA,OAAAG,IAAA;IAAA;AAGX,CAAC;AAAAK,wBAAA","names":["$splice0","$splice1","said","setSaid","createSignal","_el$","_tmpl$","$$click","onMount","_$insert","_$delegateEvents"],"ignoreList":[],"sources":["render/on-mount.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const Solid = cs.create($module_1, []);
// What the page held each time a script logged, read through the console
// `onMount` reaches from a script.
async function logged(draw) {
  const seen = [];
  const log = globalThis.window.console.log;
  globalThis.window.console.log = () => {
    seen.push(document.body.textContent ?? "");
  };
  try {
    await draw();
  } finally {
    globalThis.window.console.log = log;
  }
  return seen;
}
describe("onMount", () => {
  it("runs once, after the drawing is in the page", async () => {
    const drawing = await evaluate(cs.create($module_2, [Solid, Solid]));
    const seen = await logged(async () => render(drawing));
    assert.deepEqual(seen, ["mounted 0"]);
    assert.equal(screen.getByText(/mounted/).textContent, "mounted 1");
  });
  it("runs at once when called from a handler", async () => {
    render(await evaluate(cs.create($module_3, [Solid, Solid])));
    await userEvent.click(screen.getByRole("button"));
    assert.equal(screen.getByRole("button").textContent, "ran");
  });
});
