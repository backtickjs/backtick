import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "2l0m72ytyzijh:8:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAOiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["render/on-cleanup.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "2l0m72ytyzijh:31:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<p>drawn`);\nexports.default = $splice0 => () => {\n    $splice0().onCleanup(() => window.console.log());\n    return _tmpl$();\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;kBA8BWA,QAAA;IACDA,QAAA,EAAM,CAACC,SAAS,CAAC,MAAMC,MAAM,CAACC,OAAO,CAACC,GAAG,EAAE,CAAC;IAC5C,OAAAC,MAAA;AACF,CAAC","names":["$splice0","onCleanup","window","console","log","_tmpl$"],"ignoreList":[],"sources":["render/on-cleanup.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_3 = {
  id: "2l0m72ytyzijh:45:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<button>`);\nexports.default = ($splice0, $splice1, $splice2) => () => {\n    const [n, setN] = $splice0().createSignal(1);\n    const doubled = $splice1().createMemo(() => {\n        $splice2().onCleanup(() => window.console.log());\n        return n() * 2;\n    });\n    return (() => {\n        var _el$ = _tmpl$();\n        _el$.$$click = () => setN(n() + 1);\n        (0, web_3.insert)(_el$, doubled);\n        return _el$;\n    })();\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBA4CW,CAAAA,QAAA,EAAAC,QAAA,EAAAC,QAAA;IACD,MAAM,CAACC,CAAC,EAAEC,IAAI,CAAC,GAAGJ,QAAA,EAAM,CAACK,YAAY,CAAC,CAAC,CAAC;IACxC,MAAMC,OAAO,GAAGL,QAAA,EAAM,CAACM,UAAU,CAAC;QAChCL,QAAA,EAAM,CAACM,SAAS,CAAC,MAAMC,MAAM,CAACC,OAAO,CAACC,GAAG,EAAE,CAAC;QAC5C,OAAOR,CAAC,EAAE,GAAG,CAAC;IAChB,CAAC,CAAC;IACF;QAAA,IAAAS,IAAA,GAAAC,MAAA;QAAAD,IAAA,CAAAE,OAAA,GAAwB,MAAMV,IAAI,CAACD,CAAC,EAAE,GAAG,CAAC,CAAC;QAAAY,gBAAA,EAAAH,IAAA,EAAGN,OAAO;QAAA,OAAAM,IAAA;IAAA;AACvD,CAAC;AAAAI,wBAAA","names":["$splice0","$splice1","$splice2","n","setN","createSignal","doubled","createMemo","onCleanup","window","console","log","_el$","_tmpl$","$$click","_$insert","_$delegateEvents"],"ignoreList":[],"sources":["render/on-cleanup.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_4 = {
  id: "2l0m72ytyzijh:79:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<p>ticking`);\nexports.default = ($splice0, $splice1, $splice2) => () => {\n    const [timer, setTimer] = $splice0().createSignal(0);\n    $splice1().onMount(() => {\n        setTimer(window.setInterval(() => window.console.log(), 5));\n    });\n    $splice2().onCleanup(() => window.clearInterval(timer()));\n    return _tmpl$();\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;kBA8EW,CAAAA,QAAA,EAAAC,QAAA,EAAAC,QAAA;IACD,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGJ,QAAA,EAAM,CAACK,YAAY,CAAC,CAAC,CAAC;IAChDJ,QAAA,EAAM,CAACK,OAAO,CAAC;QACbF,QAAQ,CAACG,MAAM,CAACC,WAAW,CAAC,MAAMD,MAAM,CAACE,OAAO,CAACC,GAAG,EAAE,EAAE,CAAC,CAAC,CAAC;IAC7D,CAAC,CAAC;IACFR,QAAA,EAAM,CAACS,SAAS,CAAC,MAAMJ,MAAM,CAACK,aAAa,CAACT,KAAK,EAAE,CAAC,CAAC;IACrD,OAAAU,MAAA;AACF,CAAC","names":["$splice0","$splice1","$splice2","timer","setTimer","createSignal","onMount","window","setInterval","console","log","onCleanup","clearInterval","_tmpl$"],"ignoreList":[],"sources":["render/on-cleanup.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_5 = {
  id: "2l0m72ytyzijh:101:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<button>press`);\nexports.default = $splice0 => () => {\n    return (() => {\n        var _el$ = _tmpl$();\n        _el$.$$click = () => $splice0().onCleanup(() => window.console.log());\n        return _el$;\n    })();\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBAoGWA,QAAA;IACD;QAAA,IAAAC,IAAA,GAAAC,MAAA;QAAAD,IAAA,CAAAE,OAAA,GAEa,MAAMH,QAAA,EAAM,CAACI,SAAS,CAAC,MAAMC,MAAM,CAACC,OAAO,CAACC,GAAG,EAAE,CAAC;QAAA,OAAAN,IAAA;IAAA;AAKjE,CAAC;AAAAO,wBAAA","names":["$splice0","_el$","_tmpl$","$$click","onCleanup","window","console","log","_$delegateEvents"],"ignoreList":[],"sources":["render/on-cleanup.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const Solid = cs.create($module_1, []);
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
    const { unmount } = render(await evaluate(cs.create($module_2, [Solid])));
    assert.equal(runs, 0);
    unmount();
    assert.equal(runs, 1);
  });
  it("runs before a memo calculates again", async () => {
    render(await evaluate(cs.create($module_3, [Solid, Solid, Solid])));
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
      await evaluate(cs.create($module_4, [Solid, Solid, Solid])),
    );
    await wait(40);
    assert.ok(runs > 0);
    unmount();
    const stopped = runs;
    await wait(40);
    assert.equal(runs, stopped);
  });
  it("never runs when called from a handler", async () => {
    const { unmount } = render(await evaluate(cs.create($module_5, [Solid])));
    await userEvent.click(screen.getByRole("button"));
    unmount();
    assert.equal(runs, 0);
  });
});
