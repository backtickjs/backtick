import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "pjsri84qpzb:8:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createSignal: require("solid-js").createSignal,\n    onMount: require("solid-js").onMount\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAOmB;IACRA,YAAA,EAAAC,OAAA,aAAAD,YAAA;IAAcE,OAAA,EAAAD,OAAA,aAAAC;CAAA","names":["createSignal","require","onMount"],"ignoreList":[],"sources":["render/on-mount.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "pjsri84qpzb:31:6",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<p>`);\nexports.default = $prelude0 => {\n    const { createSignal, onMount } = $prelude0();\n    return () => {\n        const [count, setCount] = createSignal(0);\n        onMount(() => {\n            window.console.log();\n            setCount(count() + 1);\n        });\n        return (() => {\n            var _el$ = _tmpl$();\n            (0, web_2.insert)(_el$, () => "mounted " + count());\n            return _el$;\n        })();\n    };\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBA8BSA,SAAA;;WAAA;QACD,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGC,YAAY,CAAC,CAAC,CAAC;QACzCC,OAAO,CAAC;YACNC,MAAM,CAACC,OAAO,CAACC,GAAG,EAAE;YACpBL,QAAQ,CAACD,KAAK,EAAE,GAAG,CAAC,CAAC;QACvB,CAAC,CAAC;QACF;YAAA,IAAAO,IAAA,GAAAC,MAAA;YAAAC,gBAAA,EAAAF,IAAA,QAAW,UAAU,GAAGP,KAAK,EAAE;YAAA,OAAAO,IAAA;QAAA;IACjC,CAAC;CAAA","names":["$prelude0","count","setCount","createSignal","onMount","window","console","log","_el$","_tmpl$","_$insert"],"ignoreList":[],"sources":["render/on-mount.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_3 = {
  id: "pjsri84qpzb:48:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<button>`);\nexports.default = $prelude0 => {\n    const { createSignal, onMount } = $prelude0();\n    return () => {\n        const [said, setSaid] = createSignal("not yet");\n        return (() => {\n            var _el$ = _tmpl$();\n            _el$.$$click = () => onMount(() => setSaid("ran"));\n            (0, web_3.insert)(_el$, said);\n            return _el$;\n        })();\n    };\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBA+CWA,SAAA;;WAAA;QACD,MAAM,CAACC,IAAI,EAAEC,OAAO,CAAC,GAAGC,YAAY,CAAC,SAAS,CAAC;QAC/C;YAAA,IAAAC,IAAA,GAAAC,MAAA;YAAAD,IAAA,CAAAE,OAAA,GACmB,MAAMC,OAAO,CAAC,MAAML,OAAO,CAAC,KAAK,CAAC,CAAC;YAAAM,gBAAA,EAAAJ,IAAA,EACjDH,IAAI;YAAA,OAAAG,IAAA;QAAA;IAGX,CAAC;CAAA;AAAAK,wBAAA","names":["$prelude0","said","setSaid","createSignal","_el$","_tmpl$","$$click","onMount","_$insert","_$delegateEvents"],"ignoreList":[],"sources":["render/on-mount.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const cs = prelude.cs;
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
    const drawing = await evaluate(cs.create($module_2, [$prelude_1]));
    const seen = await logged(async () => render(drawing));
    assert.deepEqual(seen, ["mounted 0"]);
    assert.equal(screen.getByText(/mounted/).textContent, "mounted 1");
  });
  it("runs at once when called from a handler", async () => {
    render(await evaluate(cs.create($module_3, [$prelude_1])));
    await userEvent.click(screen.getByRole("button"));
    assert.equal(screen.getByRole("button").textContent, "ran");
  });
});
