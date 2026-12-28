import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "xou1dx0njd4g:8:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAOiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["state/computed.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "xou1dx0njd4g:29:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><button>add</button><p></p><p></p><p>`);\nexports.default = ($splice0, $splice1) => () => {\n    const [n, setN] = $splice0().createSignal(1);\n    const doubled = $splice1().createMemo(() => {\n        window.console.log();\n        return n() * 2;\n    });\n    return (() => {\n        var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling, _el$4 = _el$3.nextSibling, _el$5 = _el$4.nextSibling;\n        _el$2.$$click = () => setN(n() + 1);\n        (0, web_3.insert)(_el$3, () => "a " + doubled());\n        (0, web_3.insert)(_el$4, () => "b " + doubled());\n        (0, web_3.insert)(_el$5, () => "c " + doubled());\n        return _el$;\n    })();\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBA4BW,CAAAA,QAAA,EAAAC,QAAA;IACD,MAAM,CAACC,CAAC,EAAEC,IAAI,CAAC,GAAGH,QAAA,EAAM,CAACI,YAAY,CAAC,CAAC,CAAC;IACxC,MAAMC,OAAO,GAAGJ,QAAA,EAAM,CAACK,UAAU,CAAC;QAChCC,MAAM,CAACC,OAAO,CAACC,GAAG,EAAE;QACpB,OAAOP,CAAC,EAAE,GAAG,CAAC;IAChB,CAAC,CAAC;IACF;QAAA,IAAAQ,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAC,WAAA,EAAAE,KAAA,GAAAD,KAAA,CAAAD,WAAA;QAAAH,KAAA,CAAAM,OAAA,GAEqB,MAAMf,IAAI,CAACD,CAAC,EAAE,GAAG,CAAC,CAAC;QAAAiB,gBAAA,EAAAL,KAAA,QAChC,IAAI,GAAGT,OAAO,EAAE;QAAAc,gBAAA,EAAAH,KAAA,QAChB,IAAI,GAAGX,OAAO,EAAE;QAAAc,gBAAA,EAAAF,KAAA,QAChB,IAAI,GAAGZ,OAAO,EAAE;QAAA,OAAAK,IAAA;IAAA;AAG1B,CAAC;AAAAU,wBAAA","names":["$splice0","$splice1","n","setN","createSignal","doubled","createMemo","window","console","log","_el$","_tmpl$","_el$2","firstChild","_el$3","nextSibling","_el$4","_el$5","$$click","_$insert","_$delegateEvents"],"ignoreList":[],"sources":["state/computed.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_3 = {
  id: "xou1dx0njd4g:57:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><button>add</button><p>`);\nexports.default = ($splice0, $splice1) => () => {\n    const [n, setN] = $splice0().createSignal(1);\n    const isBig = $splice1().createMemo(() => n() > 2);\n    const label = () => {\n        window.console.log();\n        return isBig() ? "big" : "small";\n    };\n    return (() => {\n        var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling;\n        _el$2.$$click = () => setN(n() + 1);\n        (0, web_3.insert)(_el$3, label);\n        return _el$;\n    })();\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAwDW,CAAAA,QAAA,EAAAC,QAAA;IACD,MAAM,CAACC,CAAC,EAAEC,IAAI,CAAC,GAAGH,QAAA,EAAM,CAACI,YAAY,CAAC,CAAC,CAAC;IACxC,MAAMC,KAAK,GAAGJ,QAAA,EAAM,CAACK,UAAU,CAAC,MAAMJ,CAAC,EAAE,GAAG,CAAC,CAAC;IAC9C,MAAMK,KAAK,GAAGA,GAAA;QACZC,MAAM,CAACC,OAAO,CAACC,GAAG,EAAE;QACpB,OAAOL,KAAK,EAAE,GAAG,KAAK,GAAG,OAAO;IAClC,CAAC;IACD;QAAA,IAAAM,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA;QAAAH,KAAA,CAAAI,OAAA,GAEqB,MAAMd,IAAI,CAACD,CAAC,EAAE,GAAG,CAAC,CAAC;QAAAgB,gBAAA,EAAAH,KAAA,EAChCR,KAAK;QAAA,OAAAI,IAAA;IAAA;AAGf,CAAC;AAAAQ,wBAAA","names":["$splice0","$splice1","n","setN","createSignal","isBig","createMemo","label","window","console","log","_el$","_tmpl$","_el$2","firstChild","_el$3","nextSibling","$$click","_$insert","_$delegateEvents"],"ignoreList":[],"sources":["state/computed.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const Solid = cs.create($module_1, []);
// Each script logs where it runs, so a test counts the runs by counting the
// logs.
let runs = 0;
const log = globalThis.window.console.log;
describe("computed", () => {
  beforeEach(() => {
    runs = 0;
    globalThis.window.console.log = () => {
      runs = runs + 1;
    };
  });
  afterEach(() => {
    globalThis.window.console.log = log;
  });
  it("runs once per change, however many read it", async () => {
    render(await evaluate(cs.create($module_2, [Solid, Solid])));
    assert.equal(runs, 1);
    await userEvent.click(screen.getByRole("button"));
    assert.equal(runs, 2);
    assert.ok(screen.getByText("a 4"));
    assert.ok(screen.getByText("c 4"));
  });
  it("passes a change on only when its value changes", async () => {
    render(await evaluate(cs.create($module_3, [Solid, Solid])));
    assert.equal(runs, 1);
    // 1 to 2: still small, so the reader doesn't run.
    await userEvent.click(screen.getByRole("button"));
    assert.equal(runs, 1);
    // 2 to 3: big now.
    await userEvent.click(screen.getByRole("button"));
    assert.equal(runs, 2);
    assert.ok(screen.getByText("big"));
  });
});
