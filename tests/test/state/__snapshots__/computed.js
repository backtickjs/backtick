import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "3ku89tad46y9h:8:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createMemo: require("solid-js").createMemo,\n    createSignal: require("solid-js").createSignal\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAOmB;IACRA,UAAA,EAAAC,OAAA,aAAAD,UAAA;IAAYE,YAAA,EAAAD,OAAA,aAAAC;CAAA","names":["createMemo","require","createSignal"],"ignoreList":[],"sources":["state/computed.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "3ku89tad46y9h:31:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><button>add</button><p></p><p></p><p>`);\nexports.default = $prelude0 => {\n    const { createSignal, createMemo } = $prelude0();\n    return () => {\n        const [n, setN] = createSignal(1);\n        const doubled = createMemo(() => {\n            window.console.log();\n            return n() * 2;\n        });\n        return (() => {\n            var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling, _el$4 = _el$3.nextSibling, _el$5 = _el$4.nextSibling;\n            _el$2.$$click = () => setN(n() + 1);\n            (0, web_3.insert)(_el$3, () => "a " + doubled());\n            (0, web_3.insert)(_el$4, () => "b " + doubled());\n            (0, web_3.insert)(_el$5, () => "c " + doubled());\n            return _el$;\n        })();\n    };\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBA8BWA,SAAA;;WAAA;QACD,MAAM,CAACC,CAAC,EAAEC,IAAI,CAAC,GAAGC,YAAY,CAAC,CAAC,CAAC;QACjC,MAAMC,OAAO,GAAGC,UAAU,CAAC;YACzBC,MAAM,CAACC,OAAO,CAACC,GAAG,EAAE;YACpB,OAAOP,CAAC,EAAE,GAAG,CAAC;QAChB,CAAC,CAAC;QACF;YAAA,IAAAQ,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAC,WAAA,EAAAE,KAAA,GAAAD,KAAA,CAAAD,WAAA;YAAAH,KAAA,CAAAM,OAAA,GAEqB,MAAMf,IAAI,CAACD,CAAC,EAAE,GAAG,CAAC,CAAC;YAAAiB,gBAAA,EAAAL,KAAA,QAChC,IAAI,GAAGT,OAAO,EAAE;YAAAc,gBAAA,EAAAH,KAAA,QAChB,IAAI,GAAGX,OAAO,EAAE;YAAAc,gBAAA,EAAAF,KAAA,QAChB,IAAI,GAAGZ,OAAO,EAAE;YAAA,OAAAK,IAAA;QAAA;IAG1B,CAAC;CAAA;AAAAU,wBAAA","names":["$prelude0","n","setN","createSignal","doubled","createMemo","window","console","log","_el$","_tmpl$","_el$2","firstChild","_el$3","nextSibling","_el$4","_el$5","$$click","_$insert","_$delegateEvents"],"ignoreList":[],"sources":["state/computed.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_3 = {
  id: "3ku89tad46y9h:59:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><button>add</button><p>`);\nexports.default = $prelude0 => {\n    const { createSignal, createMemo } = $prelude0();\n    return () => {\n        const [n, setN] = createSignal(1);\n        const isBig = createMemo(() => n() > 2);\n        const label = () => {\n            window.console.log();\n            return isBig() ? "big" : "small";\n        };\n        return (() => {\n            var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling;\n            _el$2.$$click = () => setN(n() + 1);\n            (0, web_3.insert)(_el$3, label);\n            return _el$;\n        })();\n    };\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBA0DWA,SAAA;;WAAA;QACD,MAAM,CAACC,CAAC,EAAEC,IAAI,CAAC,GAAGC,YAAY,CAAC,CAAC,CAAC;QACjC,MAAMC,KAAK,GAAGC,UAAU,CAAC,MAAMJ,CAAC,EAAE,GAAG,CAAC,CAAC;QACvC,MAAMK,KAAK,GAAGA,GAAA;YACZC,MAAM,CAACC,OAAO,CAACC,GAAG,EAAE;YACpB,OAAOL,KAAK,EAAE,GAAG,KAAK,GAAG,OAAO;QAClC,CAAC;QACD;YAAA,IAAAM,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA;YAAAH,KAAA,CAAAI,OAAA,GAEqB,MAAMd,IAAI,CAACD,CAAC,EAAE,GAAG,CAAC,CAAC;YAAAgB,gBAAA,EAAAH,KAAA,EAChCR,KAAK;YAAA,OAAAI,IAAA;QAAA;IAGf,CAAC;CAAA;AAAAQ,wBAAA","names":["$prelude0","n","setN","createSignal","isBig","createMemo","label","window","console","log","_el$","_tmpl$","_el$2","firstChild","_el$3","nextSibling","$$click","_$insert","_$delegateEvents"],"ignoreList":[],"sources":["state/computed.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const cs = prelude.cs;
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
    render(await evaluate(cs.create($module_2, [$prelude_1])));
    assert.equal(runs, 1);
    await userEvent.click(screen.getByRole("button"));
    assert.equal(runs, 2);
    assert.ok(screen.getByText("a 4"));
    assert.ok(screen.getByText("c 4"));
  });
  it("passes a change on only when its value changes", async () => {
    render(await evaluate(cs.create($module_3, [$prelude_1])));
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
