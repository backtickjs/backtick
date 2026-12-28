import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "3381up0gi67lk:8:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAOiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["render/ref.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "3381up0gi67lk:15:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><input aria-label=name><button>edit`);\nexports.default = $splice0 => () => {\n    const [field, setField] = $splice0().createSignal(null);\n    return (() => {\n        var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling;\n        (0, web_3.use)(element => setField(element), _el$2);\n        _el$3.$$click = () => field()?.focus();\n        return _el$;\n    })();\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAcWA,QAAA;IACD,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GACrBF,QAAA,EAAM,CAACG,YAAY,CAA0B,IAAI,CAAC;IACpD;QAAA,IAAAC,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA;QAAAC,aAAA,EAEmCC,OAAO,IAAKT,QAAQ,CAACS,OAAO,CAAC,EAAAL,KAAA;QAAAE,KAAA,CAAAI,OAAA,GAC3C,MAAMX,KAAK,EAAE,EAAEY,KAAK,EAAE;QAAA,OAAAT,IAAA;IAAA;AAG7C,CAAC;AAAAU,wBAAA","names":["$splice0","field","setField","createSignal","_el$","_tmpl$","_el$2","firstChild","_el$3","nextSibling","_$use","element","$$click","focus","_$delegateEvents"],"ignoreList":[],"sources":["render/ref.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_3 = {
  id: "3381up0gi67lk:34:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<input aria-label=name>`);\nexports.default = $splice0 => () => {\n    return (() => {\n        var _el$ = _tmpl$();\n        (0, web_2.use)(element => $splice0().onMount(() => element.focus()), _el$);\n        return _el$;\n    })();\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBAiCWA,QAAA;IACD;QAAA,IAAAC,IAAA,GAAAC,MAAA;QAAAC,aAAA,EAGUC,OAAO,IAAKJ,QAAA,EAAM,CAACK,OAAO,CAAC,MAAMD,OAAO,CAACE,KAAK,EAAE,CAAC,EAAAL,IAAA;QAAA,OAAAA,IAAA;IAAA;AAG7D,CAAC","names":["$splice0","_el$","_tmpl$","_$use","element","onMount","focus"],"ignoreList":[],"sources":["render/ref.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_4 = {
  id: "3381up0gi67lk:49:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<input aria-label=name>`);\nexports.default = () => () => (() => {\n    var _el$ = _tmpl$();\n    (0, web_2.use)(() => { }, _el$);\n    return _el$;\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBAgDwB;IAAA,IAAAA,IAAA,GAAAC,MAAA;IAAAC,aAAA,EAAoC,QAAO,CAAC,EAAAF,IAAA;IAAA,OAAAA,IAAA;AAAA,IAAI","names":["_el$","_tmpl$","_$use"],"ignoreList":[],"sources":["render/ref.test.tsx"]}',
  params: [],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_5 = {
  id: "3381up0gi67lk:73:10",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nconst web_4 = require("solid-js/web");\nconst web_5 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><button>`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<p>shown`);\nexports.default = ($splice0, $splice1) => () => {\n    const [shown, setShown] = $splice0().createSignal(true);\n    const [n, setN] = $splice1().createSignal(0);\n    return (() => {\n        var _el$ = _tmpl$(), _el$2 = _el$.firstChild;\n        _el$2.$$click = () => setN(n() + 1);\n        (0, web_5.insert)(_el$2, () => "n " + n());\n        (0, web_5.insert)(_el$, (() => {\n            var _c$ = (0, web_4.memo)(() => !!shown());\n            return () => _c$() ? (() => {\n                var _el$3 = _tmpl$2();\n                (0, web_3.use)(() => window.console.log(n()), _el$3);\n                return _el$3;\n            })() : null;\n        })(), null);\n        return _el$;\n    })();\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;;;kBAwEa,CAAAA,QAAA,EAAAC,QAAA;IACD,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGH,QAAA,EAAM,CAACI,YAAY,CAAC,IAAI,CAAC;IACnD,MAAM,CAACC,CAAC,EAAEC,IAAI,CAAC,GAAGL,QAAA,EAAM,CAACG,YAAY,CAAC,CAAC,CAAC;IACxC;QAAA,IAAAG,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA;QAAAD,KAAA,CAAAE,OAAA,GAEqB,MAAML,IAAI,CAACD,CAAC,EAAE,GAAG,CAAC,CAAC;QAAAO,gBAAA,EAAAH,KAAA,QAAG,IAAI,GAAGJ,CAAC,EAAE;QAAAO,gBAAA,EAAAL,IAAA;YAAA,IAAAM,GAAA,GAAAC,cAAA,UAChDZ,KAAK,EAAE;YAAA,aAAPW,GAAA;gBAAA,IAAAE,KAAA,GAAAC,OAAA;gBAAAC,aAAA,EACS,MAAMC,MAAM,CAACC,OAAO,CAACC,GAAG,CAACf,CAAC,EAAE,CAAC,EAAAU,KAAA;gBAAA,OAAAA,KAAA;YAAA,OACnC,IAAI;QAAA;QAAA,OAAAR,IAAA;IAAA;AAGd,CAAC;AAAAc,wBAAA","names":["$splice0","$splice1","shown","setShown","createSignal","n","setN","_el$","_tmpl$","_el$2","firstChild","$$click","_$insert","_c$","_$memo","_el$3","_tmpl$2","_$use","window","console","log","_$delegateEvents"],"ignoreList":[],"sources":["render/ref.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const Solid = cs.create($module_1, []);
// `ref` hands a script the element it is written on.
describe("ref", () => {
  it("keeps the element for a handler to use", async () => {
    render(await evaluate(cs.create($module_2, [Solid])));
    await userEvent.click(screen.getByRole("button"));
    assert.equal(document.activeElement, screen.getByLabelText("name"));
  });
  it("focuses once in place, through onMount", async () => {
    render(await evaluate(cs.create($module_3, [Solid])));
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
      render(await evaluate(cs.create($module_5, [Solid, Solid])));
      const shownText = screen.getByText("shown");
      await userEvent.click(screen.getByRole("button"));
      assert.equal(screen.getByRole("button").textContent, "n 1");
      assert.equal(calls, 1);
      assert.equal(screen.getByText("shown"), shownText);
    });
  });
});
