import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "3075kev658ua5:8:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createMemo: require("solid-js").createMemo,\n    createSignal: require("solid-js").createSignal,\n    onCleanup: require("solid-js").onCleanup,\n    onMount: require("solid-js").onMount\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAOmB;IACRA,UAAA,EAAAC,OAAA,aAAAD,UAAA;IAAYE,YAAA,EAAAD,OAAA,aAAAC,YAAA;IAAcC,SAAA,EAAAF,OAAA,aAAAE,SAAA;IAAWC,OAAA,EAAAH,OAAA,aAAAG;CAAA","names":["createMemo","require","createSignal","onCleanup","onMount"],"ignoreList":[],"sources":["render/on-cleanup.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "3075kev658ua5:33:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<p>drawn`);\nexports.default = $prelude0 => {\n    const { onCleanup } = $prelude0();\n    return () => {\n        onCleanup(() => window.console.log());\n        return _tmpl$();\n    };\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;kBAgCWA,SAAA;;WAAA;QACDC,SAAS,CAAC,MAAMC,MAAM,CAACC,OAAO,CAACC,GAAG,EAAE,CAAC;QACrC,OAAAC,MAAA;IACF,CAAC;CAAA","names":["$prelude0","onCleanup","window","console","log","_tmpl$"],"ignoreList":[],"sources":["render/on-cleanup.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_3 = {
  id: "3075kev658ua5:47:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<button>`);\nexports.default = $prelude0 => {\n    const { createSignal, createMemo, onCleanup } = $prelude0();\n    return () => {\n        const [n, setN] = createSignal(1);\n        const doubled = createMemo(() => {\n            onCleanup(() => window.console.log());\n            return n() * 2;\n        });\n        return (() => {\n            var _el$ = _tmpl$();\n            _el$.$$click = () => setN(n() + 1);\n            (0, web_3.insert)(_el$, doubled);\n            return _el$;\n        })();\n    };\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBA8CWA,SAAA;;WAAA;QACD,MAAM,CAACC,CAAC,EAAEC,IAAI,CAAC,GAAGC,YAAY,CAAC,CAAC,CAAC;QACjC,MAAMC,OAAO,GAAGC,UAAU,CAAC;YACzBC,SAAS,CAAC,MAAMC,MAAM,CAACC,OAAO,CAACC,GAAG,EAAE,CAAC;YACrC,OAAOR,CAAC,EAAE,GAAG,CAAC;QAChB,CAAC,CAAC;QACF;YAAA,IAAAS,IAAA,GAAAC,MAAA;YAAAD,IAAA,CAAAE,OAAA,GAAwB,MAAMV,IAAI,CAACD,CAAC,EAAE,GAAG,CAAC,CAAC;YAAAY,gBAAA,EAAAH,IAAA,EAAGN,OAAO;YAAA,OAAAM,IAAA;QAAA;IACvD,CAAC;CAAA;AAAAI,wBAAA","names":["$prelude0","n","setN","createSignal","doubled","createMemo","onCleanup","window","console","log","_el$","_tmpl$","$$click","_$insert","_$delegateEvents"],"ignoreList":[],"sources":["render/on-cleanup.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_4 = {
  id: "3075kev658ua5:81:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<p>ticking`);\nexports.default = $prelude0 => {\n    const { createSignal, onMount, onCleanup } = $prelude0();\n    return () => {\n        const [timer, setTimer] = createSignal(0);\n        onMount(() => {\n            setTimer(window.setInterval(() => window.console.log(), 5));\n        });\n        onCleanup(() => window.clearInterval(timer()));\n        return _tmpl$();\n    };\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;kBAgFWA,SAAA;;WAAA;QACD,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGC,YAAY,CAAC,CAAC,CAAC;QACzCC,OAAO,CAAC;YACNF,QAAQ,CAACG,MAAM,CAACC,WAAW,CAAC,MAAMD,MAAM,CAACE,OAAO,CAACC,GAAG,EAAE,EAAE,CAAC,CAAC,CAAC;QAC7D,CAAC,CAAC;QACFC,SAAS,CAAC,MAAMJ,MAAM,CAACK,aAAa,CAACT,KAAK,EAAE,CAAC,CAAC;QAC9C,OAAAU,MAAA;IACF,CAAC;CAAA","names":["$prelude0","timer","setTimer","createSignal","onMount","window","setInterval","console","log","onCleanup","clearInterval","_tmpl$"],"ignoreList":[],"sources":["render/on-cleanup.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_5 = {
  id: "3075kev658ua5:103:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<button>press`);\nexports.default = $prelude0 => {\n    const { onCleanup } = $prelude0();\n    return () => {\n        return (() => {\n            var _el$ = _tmpl$();\n            _el$.$$click = () => onCleanup(() => window.console.log());\n            return _el$;\n        })();\n    };\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBAsGWA,SAAA;;WAAA;QACD;YAAA,IAAAC,IAAA,GAAAC,MAAA;YAAAD,IAAA,CAAAE,OAAA,GACmB,MAAMC,SAAS,CAAC,MAAMC,MAAM,CAACC,OAAO,CAACC,GAAG,EAAE,CAAC;YAAA,OAAAN,IAAA;QAAA;IAIhE,CAAC;CAAA;AAAAO,wBAAA","names":["$prelude0","_el$","_tmpl$","$$click","onCleanup","window","console","log","_$delegateEvents"],"ignoreList":[],"sources":["render/on-cleanup.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const cs = prelude.cs;
// Each script logs where it runs, so a test counts the runs by counting the
// logs.
let runs = 0;
const log = globalThis.window.console.log;
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
describe("onCleanup", () => {
  beforeEach(() => {
    runs = 0;
    globalThis.window.console.log = () => {
      runs = runs + 1;
    };
  });
  afterEach(() => {
    globalThis.window.console.log = log;
  });
  it("runs when the drawing is removed", async () => {
    const { unmount } = render(
      await evaluate(cs.create($module_2, [$prelude_1])),
    );
    assert.equal(runs, 0);
    unmount();
    assert.equal(runs, 1);
  });
  it("runs before a memo calculates again", async () => {
    render(await evaluate(cs.create($module_3, [$prelude_1])));
    assert.equal(runs, 0);
    await userEvent.click(screen.getByRole("button"));
    assert.equal(runs, 1);
    assert.equal(screen.getByRole("button").textContent, "4");
  });
  it("stops what onMount started", async (t) => {
    // Every interval the script starts is cleared once the test ends, so a
    // cleanup that never ran fails the test rather than hanging the run.
    const started = [];
    const setInterval = globalThis.window.setInterval;
    t.mock.method(globalThis.window, "setInterval", (handler, timeout) => {
      const id = setInterval(handler, timeout);
      started.push(id);
      return id;
    });
    t.after(() => started.forEach((id) => globalThis.window.clearInterval(id)));
    const { unmount } = render(
      await evaluate(cs.create($module_4, [$prelude_1])),
    );
    await wait(40);
    assert.ok(runs > 0);
    unmount();
    const stopped = runs;
    await wait(40);
    assert.equal(runs, stopped);
  });
  it("never runs when called from a handler", async () => {
    const { unmount } = render(
      await evaluate(cs.create($module_5, [$prelude_1])),
    );
    await userEvent.click(screen.getByRole("button"));
    unmount();
    assert.equal(runs, 0);
  });
});
