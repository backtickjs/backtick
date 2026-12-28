import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "2egoklv117aja:8:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createMemo: require("solid-js").createMemo,\n    createSignal: require("solid-js").createSignal\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAOmB;IACRA,UAAA,EAAAC,OAAA,aAAAD,UAAA;IAAYE,YAAA,EAAAD,OAAA,aAAAC;CAAA","names":["createMemo","require","createSignal"],"ignoreList":[],"sources":["state/equals.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "2egoklv117aja:33:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><button>add</button><p>`);\nexports.default = $prelude0 => {\n    const { createSignal, createMemo } = $prelude0();\n    return () => {\n        const [n, setN] = createSignal(1);\n        const size = createMemo(() => ({\n            isBig: n() > 2,\n            n: n()\n        }), undefined, {\n            equals: (previous, next) => previous.isBig === next.isBig\n        });\n        const label = () => {\n            window.console.log();\n            return size().isBig ? "big" : "small";\n        };\n        return (() => {\n            var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling;\n            _el$2.$$click = () => setN(n() + 1);\n            (0, web_3.insert)(_el$3, label);\n            return _el$;\n        })();\n    };\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAgCWA,SAAA;;WAAA;QACD,MAAM,CAACC,CAAC,EAAEC,IAAI,CAAC,GAAGC,YAAY,CAAC,CAAC,CAAC;QACjC,MAAMC,IAAI,GAAGC,UAAU,CACrB,OAAO;YAAEC,KAAK,EAAEL,CAAC,EAAE,GAAG,CAAC;YAAEA,CAAC,EAAEA,CAAC;SAAI,CAAC,EAClCM,SAAS,EACT;YAAEC,MAAM,EAAEA,CAACC,QAAQ,EAAEC,IAAI,KAAKD,QAAQ,CAACH,KAAK,KAAKI,IAAI,CAACJ;SAAO,CAC9D;QACD,MAAMK,KAAK,GAAGA,GAAA;YACZC,MAAM,CAACC,OAAO,CAACC,GAAG,EAAE;YACpB,OAAOV,IAAI,EAAE,CAACE,KAAK,GAAG,KAAK,GAAG,OAAO;QACvC,CAAC;QACD;YAAA,IAAAS,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA;YAAAH,KAAA,CAAAI,OAAA,GAEqB,MAAMnB,IAAI,CAACD,CAAC,EAAE,GAAG,CAAC,CAAC;YAAAqB,gBAAA,EAAAH,KAAA,EAChCR,KAAK;YAAA,OAAAI,IAAA;QAAA;IAGf,CAAC;CAAA;AAAAQ,wBAAA","names":["$prelude0","n","setN","createSignal","size","createMemo","isBig","undefined","equals","previous","next","label","window","console","log","_el$","_tmpl$","_el$2","firstChild","_el$3","nextSibling","$$click","_$insert","_$delegateEvents"],"ignoreList":[],"sources":["state/equals.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_3 = {
  id: "2egoklv117aja:67:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><button>same</button><p>`);\nexports.default = $prelude0 => {\n    const { createSignal } = $prelude0();\n    return () => {\n        const [point, setPoint] = createSignal({\n            x: 1\n        }, {\n            equals: (previous, next) => previous.x === next.x\n        });\n        const label = () => {\n            window.console.log();\n            return "x " + point().x;\n        };\n        return (() => {\n            var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling;\n            _el$2.$$click = () => setPoint({\n                x: point().x\n            });\n            (0, web_3.insert)(_el$3, label);\n            return _el$;\n        })();\n    };\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAkEWA,SAAA;;WAAA;QACD,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGC,YAAY,CACpC;YAAEC,CAAC,EAAE;SAAG,EACR;YAAEC,MAAM,EAAEA,CAACC,QAAQ,EAAEC,IAAI,KAAKD,QAAQ,CAACF,CAAC,KAAKG,IAAI,CAACH;SAAG,CACtD;QACD,MAAMI,KAAK,GAAGA,GAAA;YACZC,MAAM,CAACC,OAAO,CAACC,GAAG,EAAE;YACpB,OAAO,IAAI,GAAGV,KAAK,EAAE,CAACG,CAAC;QACzB,CAAC;QACD;YAAA,IAAAQ,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA;YAAAH,KAAA,CAAAI,OAAA,GAEqB,MAAMhB,QAAQ,CAAC;gBAAEE,CAAC,EAAEH,KAAK,EAAE,CAACG;aAAG,CAAC;YAAAe,gBAAA,EAAAH,KAAA,EAC7CR,KAAK;YAAA,OAAAI,IAAA;QAAA;IAGf,CAAC;CAAA;AAAAQ,wBAAA","names":["$prelude0","point","setPoint","createSignal","x","equals","previous","next","label","window","console","log","_el$","_tmpl$","_el$2","firstChild","_el$3","nextSibling","$$click","_$insert","_$delegateEvents"],"ignoreList":[],"sources":["state/equals.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_4 = {
  id: "2egoklv117aja:92:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<button>`);\nexports.default = $prelude0 => {\n    const { createSignal } = $prelude0();\n    return () => {\n        const [n, setN] = createSignal(1, {\n            equals: (previous, next) => {\n                window.console.log(previous, next);\n                return previous === next;\n            }\n        });\n        return (() => {\n            var _el$ = _tmpl$();\n            _el$.$$click = () => setN(2);\n            (0, web_3.insert)(_el$, () => "n " + n());\n            return _el$;\n        })();\n    };\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBA2FWA,SAAA;;WAAA;QACD,MAAM,CAACC,CAAC,EAAEC,IAAI,CAAC,GAAGC,YAAY,CAAC,CAAC,EAAE;YAChCC,MAAM,EAAEA,CAACC,QAAQ,EAAEC,IAAI;gBACrBC,MAAM,CAACC,OAAO,CAACC,GAAG,CAACJ,QAAQ,EAAEC,IAAI,CAAC;gBAClC,OAAOD,QAAQ,KAAKC,IAAI;YAC1B;SACD,CAAC;QACF;YAAA,IAAAI,IAAA,GAAAC,MAAA;YAAAD,IAAA,CAAAE,OAAA,GAAwB,MAAMV,IAAI,CAAC,CAAC,CAAC;YAAAW,gBAAA,EAAAH,IAAA,QAAG,IAAI,GAAGT,CAAC,EAAE;YAAA,OAAAS,IAAA;QAAA;IACpD,CAAC;CAAA;AAAAI,wBAAA","names":["$prelude0","n","setN","createSignal","equals","previous","next","window","console","log","_el$","_tmpl$","$$click","_$insert","_$delegateEvents"],"ignoreList":[],"sources":["state/equals.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_5 = {
  id: "2egoklv117aja:111:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><button>same</button><p>`);\nexports.default = $prelude0 => {\n    const { createSignal } = $prelude0();\n    return () => {\n        const [n, setN] = createSignal(1);\n        const label = () => {\n            window.console.log();\n            return "n " + n();\n        };\n        return (() => {\n            var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling;\n            _el$2.$$click = () => setN(1);\n            (0, web_3.insert)(_el$3, label);\n            return _el$;\n        })();\n    };\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBA8GWA,SAAA;;WAAA;QACD,MAAM,CAACC,CAAC,EAAEC,IAAI,CAAC,GAAGC,YAAY,CAAC,CAAC,CAAC;QACjC,MAAMC,KAAK,GAAGA,GAAA;YACZC,MAAM,CAACC,OAAO,CAACC,GAAG,EAAE;YACpB,OAAO,IAAI,GAAGN,CAAC,EAAE;QACnB,CAAC;QACD;YAAA,IAAAO,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA;YAAAH,KAAA,CAAAI,OAAA,GAEqB,MAAMZ,IAAI,CAAC,CAAC,CAAC;YAAAa,gBAAA,EAAAH,KAAA,EAC1BR,KAAK;YAAA,OAAAI,IAAA;QAAA;IAGf,CAAC;CAAA;AAAAQ,wBAAA","names":["$prelude0","n","setN","createSignal","label","window","console","log","_el$","_tmpl$","_el$2","firstChild","_el$3","nextSibling","$$click","_$insert","_$delegateEvents"],"ignoreList":[],"sources":["state/equals.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_6 = {
  id: "2egoklv117aja:133:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><button>same</button><p>`);\nexports.default = $prelude0 => {\n    const { createSignal } = $prelude0();\n    return () => {\n        const [point, setPoint] = createSignal({\n            x: 1\n        });\n        const label = () => {\n            window.console.log();\n            return "x " + point().x;\n        };\n        return (() => {\n            var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling;\n            _el$2.$$click = () => setPoint({\n                x: point().x\n            });\n            (0, web_3.insert)(_el$3, label);\n            return _el$;\n        })();\n    };\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAoIWA,SAAA;;WAAA;QACD,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGC,YAAY,CAAC;YAAEC,CAAC,EAAE;SAAG,CAAC;QAChD,MAAMC,KAAK,GAAGA,GAAA;YACZC,MAAM,CAACC,OAAO,CAACC,GAAG,EAAE;YACpB,OAAO,IAAI,GAAGP,KAAK,EAAE,CAACG,CAAC;QACzB,CAAC;QACD;YAAA,IAAAK,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA;YAAAH,KAAA,CAAAI,OAAA,GAEqB,MAAMb,QAAQ,CAAC;gBAAEE,CAAC,EAAEH,KAAK,EAAE,CAACG;aAAG,CAAC;YAAAY,gBAAA,EAAAH,KAAA,EAC7CR,KAAK;YAAA,OAAAI,IAAA;QAAA;IAGf,CAAC;CAAA;AAAAQ,wBAAA","names":["$prelude0","point","setPoint","createSignal","x","label","window","console","log","_el$","_tmpl$","_el$2","firstChild","_el$3","nextSibling","$$click","_$insert","_$delegateEvents"],"ignoreList":[],"sources":["state/equals.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const cs = prelude.cs;
// Each reader logs when it runs, so a test counts the runs by counting the
// logs, and reads what was logged.
let logged = [];
const log = globalThis.window.console.log;
const press = () => userEvent.click(screen.getByRole("button"));
describe("equals", () => {
  beforeEach(() => {
    logged = [];
    globalThis.window.console.log = (...values) => {
      logged.push(values);
    };
  });
  afterEach(() => {
    globalThis.window.console.log = log;
  });
  it("keeps a memo's readers from updating for an equal value", async () => {
    render(await evaluate(cs.create($module_2, [$prelude_1])));
    assert.equal(logged.length, 1);
    // A new object, but `isBig` is still false.
    await press();
    assert.equal(logged.length, 1);
    await press();
    assert.equal(logged.length, 2);
    assert.ok(screen.getByText("big"));
  });
  it("keeps a signal's readers from updating for an equal value", async () => {
    render(await evaluate(cs.create($module_3, [$prelude_1])));
    await press();
    assert.equal(logged.length, 1);
  });
  it("is handed the previous and the next value", async () => {
    render(await evaluate(cs.create($module_4, [$prelude_1])));
    await press();
    assert.deepEqual(logged, [[1, 2]]);
    assert.equal(screen.getByRole("button").textContent, "n 2");
  });
  it("is `===` when left out, so the same number doesn't update", async () => {
    render(await evaluate(cs.create($module_5, [$prelude_1])));
    await press();
    assert.equal(logged.length, 1);
  });
  it("is `===` when left out, so a new object always updates", async () => {
    render(await evaluate(cs.create($module_6, [$prelude_1])));
    await press();
    assert.equal(logged.length, 2);
  });
});
