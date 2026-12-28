import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "2s51z3tobpffv:8:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAOiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["state/equals.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "2s51z3tobpffv:31:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><button>add</button><p>`);\nexports.default = ($splice0, $splice1) => () => {\n    const [n, setN] = $splice0().createSignal(1);\n    const size = $splice1().createMemo(() => ({\n        isBig: n() > 2,\n        n: n()\n    }), undefined, {\n        equals: (previous, next) => previous.isBig === next.isBig\n    });\n    const label = () => {\n        window.console.log();\n        return size().isBig ? "big" : "small";\n    };\n    return (() => {\n        var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling;\n        _el$2.$$click = () => setN(n() + 1);\n        (0, web_3.insert)(_el$3, label);\n        return _el$;\n    })();\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBA8BW,CAAAA,QAAA,EAAAC,QAAA;IACD,MAAM,CAACC,CAAC,EAAEC,IAAI,CAAC,GAAGH,QAAA,EAAM,CAACI,YAAY,CAAC,CAAC,CAAC;IACxC,MAAMC,IAAI,GAAGJ,QAAA,EAAM,CAACK,UAAU,CAC5B,OAAO;QAAEC,KAAK,EAAEL,CAAC,EAAE,GAAG,CAAC;QAAEA,CAAC,EAAEA,CAAC;KAAI,CAAC,EAClCM,SAAS,EACT;QAAEC,MAAM,EAAEA,CAACC,QAAQ,EAAEC,IAAI,KAAKD,QAAQ,CAACH,KAAK,KAAKI,IAAI,CAACJ;KAAO,CAC9D;IACD,MAAMK,KAAK,GAAGA,GAAA;QACZC,MAAM,CAACC,OAAO,CAACC,GAAG,EAAE;QACpB,OAAOV,IAAI,EAAE,CAACE,KAAK,GAAG,KAAK,GAAG,OAAO;IACvC,CAAC;IACD;QAAA,IAAAS,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA;QAAAH,KAAA,CAAAI,OAAA,GAEqB,MAAMnB,IAAI,CAACD,CAAC,EAAE,GAAG,CAAC,CAAC;QAAAqB,gBAAA,EAAAH,KAAA,EAChCR,KAAK;QAAA,OAAAI,IAAA;IAAA;AAGf,CAAC;AAAAQ,wBAAA","names":["$splice0","$splice1","n","setN","createSignal","size","createMemo","isBig","undefined","equals","previous","next","label","window","console","log","_el$","_tmpl$","_el$2","firstChild","_el$3","nextSibling","$$click","_$insert","_$delegateEvents"],"ignoreList":[],"sources":["state/equals.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_3 = {
  id: "2s51z3tobpffv:65:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><button>same</button><p>`);\nexports.default = $splice0 => () => {\n    const [point, setPoint] = $splice0().createSignal({\n        x: 1\n    }, {\n        equals: (previous, next) => previous.x === next.x\n    });\n    const label = () => {\n        window.console.log();\n        return "x " + point().x;\n    };\n    return (() => {\n        var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling;\n        _el$2.$$click = () => setPoint({\n            x: point().x\n        });\n        (0, web_3.insert)(_el$3, label);\n        return _el$;\n    })();\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAgEWA,QAAA;IACD,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGF,QAAA,EAAM,CAACG,YAAY,CAC3C;QAAEC,CAAC,EAAE;KAAG,EACR;QAAEC,MAAM,EAAEA,CAACC,QAAQ,EAAEC,IAAI,KAAKD,QAAQ,CAACF,CAAC,KAAKG,IAAI,CAACH;KAAG,CACtD;IACD,MAAMI,KAAK,GAAGA,GAAA;QACZC,MAAM,CAACC,OAAO,CAACC,GAAG,EAAE;QACpB,OAAO,IAAI,GAAGV,KAAK,EAAE,CAACG,CAAC;IACzB,CAAC;IACD;QAAA,IAAAQ,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA;QAAAH,KAAA,CAAAI,OAAA,GAEqB,MAAMhB,QAAQ,CAAC;YAAEE,CAAC,EAAEH,KAAK,EAAE,CAACG;SAAG,CAAC;QAAAe,gBAAA,EAAAH,KAAA,EAC7CR,KAAK;QAAA,OAAAI,IAAA;IAAA;AAGf,CAAC;AAAAQ,wBAAA","names":["$splice0","point","setPoint","createSignal","x","equals","previous","next","label","window","console","log","_el$","_tmpl$","_el$2","firstChild","_el$3","nextSibling","$$click","_$insert","_$delegateEvents"],"ignoreList":[],"sources":["state/equals.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_4 = {
  id: "2s51z3tobpffv:90:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<button>`);\nexports.default = $splice0 => () => {\n    const [n, setN] = $splice0().createSignal(1, {\n        equals: (previous, next) => {\n            window.console.log(previous, next);\n            return previous === next;\n        }\n    });\n    return (() => {\n        var _el$ = _tmpl$();\n        _el$.$$click = () => setN(2);\n        (0, web_3.insert)(_el$, () => "n " + n());\n        return _el$;\n    })();\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAyFWA,QAAA;IACD,MAAM,CAACC,CAAC,EAAEC,IAAI,CAAC,GAAGF,QAAA,EAAM,CAACG,YAAY,CAAC,CAAC,EAAE;QACvCC,MAAM,EAAEA,CAACC,QAAQ,EAAEC,IAAI;YACrBC,MAAM,CAACC,OAAO,CAACC,GAAG,CAACJ,QAAQ,EAAEC,IAAI,CAAC;YAClC,OAAOD,QAAQ,KAAKC,IAAI;QAC1B;KACD,CAAC;IACF;QAAA,IAAAI,IAAA,GAAAC,MAAA;QAAAD,IAAA,CAAAE,OAAA,GAAwB,MAAMV,IAAI,CAAC,CAAC,CAAC;QAAAW,gBAAA,EAAAH,IAAA,QAAG,IAAI,GAAGT,CAAC,EAAE;QAAA,OAAAS,IAAA;IAAA;AACpD,CAAC;AAAAI,wBAAA","names":["$splice0","n","setN","createSignal","equals","previous","next","window","console","log","_el$","_tmpl$","$$click","_$insert","_$delegateEvents"],"ignoreList":[],"sources":["state/equals.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_5 = {
  id: "2s51z3tobpffv:109:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><button>same</button><p>`);\nexports.default = $splice0 => () => {\n    const [n, setN] = $splice0().createSignal(1);\n    const label = () => {\n        window.console.log();\n        return "n " + n();\n    };\n    return (() => {\n        var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling;\n        _el$2.$$click = () => setN(1);\n        (0, web_3.insert)(_el$3, label);\n        return _el$;\n    })();\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBA4GWA,QAAA;IACD,MAAM,CAACC,CAAC,EAAEC,IAAI,CAAC,GAAGF,QAAA,EAAM,CAACG,YAAY,CAAC,CAAC,CAAC;IACxC,MAAMC,KAAK,GAAGA,GAAA;QACZC,MAAM,CAACC,OAAO,CAACC,GAAG,EAAE;QACpB,OAAO,IAAI,GAAGN,CAAC,EAAE;IACnB,CAAC;IACD;QAAA,IAAAO,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA;QAAAH,KAAA,CAAAI,OAAA,GAEqB,MAAMZ,IAAI,CAAC,CAAC,CAAC;QAAAa,gBAAA,EAAAH,KAAA,EAC1BR,KAAK;QAAA,OAAAI,IAAA;IAAA;AAGf,CAAC;AAAAQ,wBAAA","names":["$splice0","n","setN","createSignal","label","window","console","log","_el$","_tmpl$","_el$2","firstChild","_el$3","nextSibling","$$click","_$insert","_$delegateEvents"],"ignoreList":[],"sources":["state/equals.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_6 = {
  id: "2s51z3tobpffv:131:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><button>same</button><p>`);\nexports.default = $splice0 => () => {\n    const [point, setPoint] = $splice0().createSignal({\n        x: 1\n    });\n    const label = () => {\n        window.console.log();\n        return "x " + point().x;\n    };\n    return (() => {\n        var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling;\n        _el$2.$$click = () => setPoint({\n            x: point().x\n        });\n        (0, web_3.insert)(_el$3, label);\n        return _el$;\n    })();\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAkIWA,QAAA;IACD,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGF,QAAA,EAAM,CAACG,YAAY,CAAC;QAAEC,CAAC,EAAE;KAAG,CAAC;IACvD,MAAMC,KAAK,GAAGA,GAAA;QACZC,MAAM,CAACC,OAAO,CAACC,GAAG,EAAE;QACpB,OAAO,IAAI,GAAGP,KAAK,EAAE,CAACG,CAAC;IACzB,CAAC;IACD;QAAA,IAAAK,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA;QAAAH,KAAA,CAAAI,OAAA,GAEqB,MAAMb,QAAQ,CAAC;YAAEE,CAAC,EAAEH,KAAK,EAAE,CAACG;SAAG,CAAC;QAAAY,gBAAA,EAAAH,KAAA,EAC7CR,KAAK;QAAA,OAAAI,IAAA;IAAA;AAGf,CAAC;AAAAQ,wBAAA","names":["$splice0","point","setPoint","createSignal","x","label","window","console","log","_el$","_tmpl$","_el$2","firstChild","_el$3","nextSibling","$$click","_$insert","_$delegateEvents"],"ignoreList":[],"sources":["state/equals.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const Solid = cs.create($module_1, []);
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
    render(await evaluate(cs.create($module_2, [Solid, Solid])));
    assert.equal(logged.length, 1);
    // A new object, but `isBig` is still false.
    await press();
    assert.equal(logged.length, 1);
    await press();
    assert.equal(logged.length, 2);
    assert.ok(screen.getByText("big"));
  });
  it("keeps a signal's readers from updating for an equal value", async () => {
    render(await evaluate(cs.create($module_3, [Solid])));
    await press();
    assert.equal(logged.length, 1);
  });
  it("is handed the previous and the next value", async () => {
    render(await evaluate(cs.create($module_4, [Solid])));
    await press();
    assert.deepEqual(logged, [[1, 2]]);
    assert.equal(screen.getByRole("button").textContent, "n 2");
  });
  it("is `===` when left out, so the same number doesn't update", async () => {
    render(await evaluate(cs.create($module_5, [Solid])));
    await press();
    assert.equal(logged.length, 1);
  });
  it("is `===` when left out, so a new object always updates", async () => {
    render(await evaluate(cs.create($module_6, [Solid])));
    await press();
    assert.equal(logged.length, 2);
  });
});
