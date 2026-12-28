import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "30jvvmqw43m5p:8:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createSignal: require("solid-js").createSignal,\n    onMount: require("solid-js").onMount\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAOmB;IACRA,YAAA,EAAAC,OAAA,aAAAD,YAAA;IAAcE,OAAA,EAAAD,OAAA,aAAAC;CAAA","names":["createSignal","require","onMount"],"ignoreList":[],"sources":["render/ref.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "30jvvmqw43m5p:17:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><input aria-label=name><button>edit`);\nexports.default = $prelude0 => {\n    const { createSignal } = $prelude0();\n    return () => {\n        const [field, setField] = createSignal(null);\n        return (() => {\n            var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling;\n            (0, web_3.use)(element => setField(element), _el$2);\n            _el$3.$$click = () => field()?.focus();\n            return _el$;\n        })();\n    };\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAgBWA,SAAA;;WAAA;QACD,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGC,YAAY,CAA0B,IAAI,CAAC;QACrE;YAAA,IAAAC,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA;YAAAC,aAAA,EAEmCC,OAAO,IAAKT,QAAQ,CAACS,OAAO,CAAC,EAAAL,KAAA;YAAAE,KAAA,CAAAI,OAAA,GAC3C,MAAMX,KAAK,EAAE,EAAEY,KAAK,EAAE;YAAA,OAAAT,IAAA;QAAA;IAG7C,CAAC;CAAA;AAAAU,wBAAA","names":["$prelude0","field","setField","createSignal","_el$","_tmpl$","_el$2","firstChild","_el$3","nextSibling","_$use","element","$$click","focus","_$delegateEvents"],"ignoreList":[],"sources":["render/ref.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_3 = {
  id: "30jvvmqw43m5p:35:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<input aria-label=name>`);\nexports.default = $prelude0 => {\n    const { onMount } = $prelude0();\n    return () => {\n        return (() => {\n            var _el$ = _tmpl$();\n            (0, web_2.use)(element => onMount(() => element.focus()), _el$);\n            return _el$;\n        })();\n    };\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBAkCWA,SAAA;;WAAA;QACD;YAAA,IAAAC,IAAA,GAAAC,MAAA;YAAAC,aAAA,EAGUC,OAAO,IAAKC,OAAO,CAAC,MAAMD,OAAO,CAACE,KAAK,EAAE,CAAC,EAAAL,IAAA;YAAA,OAAAA,IAAA;QAAA;IAGtD,CAAC;CAAA","names":["$prelude0","_el$","_tmpl$","_$use","element","onMount","focus"],"ignoreList":[],"sources":["render/ref.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_4 = {
  id: "30jvvmqw43m5p:50:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<input aria-label=name>`);\nexports.default = () => () => (() => {\n    var _el$ = _tmpl$();\n    (0, web_2.use)(() => { }, _el$);\n    return _el$;\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBAiDwB;IAAA,IAAAA,IAAA,GAAAC,MAAA;IAAAC,aAAA,EAAoC,QAAO,CAAC,EAAAF,IAAA;IAAA,OAAAA,IAAA;AAAA,IAAI","names":["_el$","_tmpl$","_$use"],"ignoreList":[],"sources":["render/ref.test.tsx"]}',
  params: [],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_5 = {
  id: "30jvvmqw43m5p:74:10",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nconst web_4 = require("solid-js/web");\nconst web_5 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><button>`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<p>shown`);\nexports.default = $prelude0 => {\n    const { createSignal } = $prelude0();\n    return () => {\n        const [shown, setShown] = createSignal(true);\n        const [n, setN] = createSignal(0);\n        return (() => {\n            var _el$ = _tmpl$(), _el$2 = _el$.firstChild;\n            _el$2.$$click = () => setN(n() + 1);\n            (0, web_5.insert)(_el$2, () => "n " + n());\n            (0, web_5.insert)(_el$, (() => {\n                var _c$ = (0, web_4.memo)(() => !!shown());\n                return () => _c$() ? (() => {\n                    var _el$3 = _tmpl$2();\n                    (0, web_3.use)(() => window.console.log(n()), _el$3);\n                    return _el$3;\n                })() : null;\n            })(), null);\n            return _el$;\n        })();\n    };\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;;;kBAyEaA,SAAA;;WAAA;QACD,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGC,YAAY,CAAC,IAAI,CAAC;QAC5C,MAAM,CAACC,CAAC,EAAEC,IAAI,CAAC,GAAGF,YAAY,CAAC,CAAC,CAAC;QACjC;YAAA,IAAAG,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA;YAAAD,KAAA,CAAAE,OAAA,GAEqB,MAAML,IAAI,CAACD,CAAC,EAAE,GAAG,CAAC,CAAC;YAAAO,gBAAA,EAAAH,KAAA,QAAG,IAAI,GAAGJ,CAAC,EAAE;YAAAO,gBAAA,EAAAL,IAAA;gBAAA,IAAAM,GAAA,GAAAC,cAAA,UAChDZ,KAAK,EAAE;gBAAA,aAAPW,GAAA;oBAAA,IAAAE,KAAA,GAAAC,OAAA;oBAAAC,aAAA,EACS,MAAMC,MAAM,CAACC,OAAO,CAACC,GAAG,CAACf,CAAC,EAAE,CAAC,EAAAU,KAAA;oBAAA,OAAAA,KAAA;gBAAA,OACnC,IAAI;YAAA;YAAA,OAAAR,IAAA;QAAA;IAGd,CAAC;CAAA;AAAAc,wBAAA","names":["$prelude0","shown","setShown","createSignal","n","setN","_el$","_tmpl$","_el$2","firstChild","$$click","_$insert","_c$","_$memo","_el$3","_tmpl$2","_$use","window","console","log","_$delegateEvents"],"ignoreList":[],"sources":["render/ref.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const cs = prelude.cs;
// `ref` hands a script the element it is written on.
describe("ref", () => {
  it("keeps the element for a handler to use", async () => {
    render(await evaluate(cs.create($module_2, [$prelude_1])));
    await userEvent.click(screen.getByRole("button"));
    assert.equal(document.activeElement, screen.getByLabelText("name"));
  });
  it("focuses once in place, through onMount", async () => {
    render(await evaluate(cs.create($module_3, [$prelude_1])));
    assert.equal(document.activeElement, screen.getByLabelText("name"));
  });
  it("is not written as an attribute", async () => {
    render(await evaluate(cs.create($module_4, [])));
    assert.equal(screen.getByLabelText("name").hasAttribute("ref"), false);
  });
  describe("is called once", () => {
    let calls = 0;
    const log = globalThis.window.console.log;
    beforeEach(() => {
      calls = 0;
      globalThis.window.console.log = () => {
        calls = calls + 1;
      };
    });
    afterEach(() => {
      globalThis.window.console.log = log;
    });
    // Drawn by a conditional, whose computation re-runs whenever it reads
    // something that changes, so a tracked read in `ref` would draw the
    // element again.
    it("even when a signal it read changes", async () => {
      render(await evaluate(cs.create($module_5, [$prelude_1])));
      const shownText = screen.getByText("shown");
      await userEvent.click(screen.getByRole("button"));
      assert.equal(screen.getByRole("button").textContent, "n 1");
      assert.equal(calls, 1);
      assert.equal(screen.getByText("shown"), shownText);
    });
  });
});
