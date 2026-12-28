import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { snapshotCase } from "../snapshotCase.ts";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "1ucdo9xptlavg:9:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAQiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["render/script-bound-tag-capture.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "1ucdo9xptlavg:14:30",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<b>`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<div><button>more`);\nexports.default = ($splice0, $splice1, $splice2, $splice3, $splice4) => () => {\n    const [count, setCount] = $splice0().createSignal(0);\n    const Badge = props => (() => {\n        var _el$ = _tmpl$();\n        (0, web_3.insert)(_el$, () => "n " + props.n);\n        return _el$;\n    })();\n    return (() => {\n        var _el$2 = _tmpl$2(), _el$3 = _el$2.firstChild;\n        (0, web_3.insert)(_el$2, () => $splice1(count, Badge), _el$3);\n        (0, web_3.insert)(_el$2, () => $splice2(count, Badge)(), _el$3);\n        (0, web_3.insert)(_el$2, () => $splice3(count, Badge), _el$3);\n        (0, web_3.insert)(_el$2, () => $splice4(count, Badge), _el$3);\n        _el$3.$$click = () => setCount(count() + 1);\n        return _el$2;\n    })();\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAaiC,CAAAA,QAAA,EAAAC,QAAA,EAAAC,QAAA,EAAAC,QAAA,EAAAC,QAAA;IAC/B,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGN,QAAA,EAAM,CAACO,YAAY,CAAC,CAAC,CAAC;IAChD,MAAMC,KAAK,GAAIC,KAAoB;QAAA,IAAAC,IAAA,GAAAC,MAAA;QAAAC,gBAAA,EAAAF,IAAA,QAAS,IAAI,GAAGD,KAAK,CAACI,CAAC;QAAA,OAAAH,IAAA;IAAA,IAAK;IAE/D;QAAA,IAAAI,KAAA,GAAAC,OAAA,IAAAC,KAAA,GAAAF,KAAA,CAAAG,UAAA;QAAAL,gBAAA,EAAAE,KAAA,QAEKb,QAAA,CAAAI,KAAA,EAAAG,KAAA,CAA4B,EAAAQ,KAAA;QAAAJ,gBAAA,EAAAE,KAAA,QAC5BZ,QAAA,CAAAG,KAAA,EAAAG,KAAA,CAGE,EAAE,EAAAQ,KAAA;QAAAJ,gBAAA,EAAAE,KAAA,QACJX,QAAA,CAAAE,KAAA,EAAAG,KAAA,CAA+D,EAAAQ,KAAA;QAAAJ,gBAAA,EAAAE,KAAA,QAE9DV,QAAA,CAAAC,KAAA,EAAAG,KAAA,CAKF,EAAAQ,KAAA;QAAAA,KAAA,CAAAE,OAAA,GACiB,MAAMZ,QAAQ,CAACD,KAAK,EAAE,GAAG,CAAC,CAAC;QAAA,OAAAS,KAAA;IAAA;AAGlD,CAAC;AAAAK,wBAAA","names":["$splice0","$splice1","$splice2","$splice3","$splice4","count","setCount","createSignal","Badge","props","_el$","_tmpl$","_$insert","n","_el$2","_tmpl$2","_el$3","firstChild","$$click","_$delegateEvents"],"ignoreList":[],"sources":["render/script-bound-tag-capture.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    {
      kind: "splice",
      bindings: ["count$1ucdo9xptlavg$0", "Badge$1ucdo9xptlavg$2"],
    },
    {
      kind: "splice",
      bindings: ["count$1ucdo9xptlavg$0", "Badge$1ucdo9xptlavg$2"],
    },
    {
      kind: "splice",
      bindings: ["count$1ucdo9xptlavg$0", "Badge$1ucdo9xptlavg$2"],
    },
    {
      kind: "splice",
      bindings: ["count$1ucdo9xptlavg$0", "Badge$1ucdo9xptlavg$2"],
    },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_3 = {
  id: "1ucdo9xptlavg:20:9",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = ($capture0, $capture1) => (0, web_1.createComponent)($capture0, {\n    get n() {\n        return $capture1();\n    }\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAmBY,CAAAA,SAAA,EAAAC,SAAA,KAAAC,yBAAA,EAACF,SAAK;IAAA,IAACG,CAACA;QAAA,OAAEF,SAAK,EAAE;IAAA;CAAA,CAAI","names":["$capture0","$capture1","_$createComponent","n"],"ignoreList":[],"sources":["render/script-bound-tag-capture.test.tsx"]}',
  params: [
    { kind: "capture", key: "Badge$1ucdo9xptlavg$2" },
    { kind: "capture", key: "count$1ucdo9xptlavg$0" },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_4 = {
  id: "1ucdo9xptlavg:21:9",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $capture1, $capture2) => () => {\n    const skipped = 10;\n    return $splice0($capture1, $capture2);\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAoBY,CAAAA,QAAA,EAAAC,SAAA,EAAAC,SAAA;IACJ,MAAMC,OAAO,GAAG,EAAE;IAClB,OAAOH,QAAA,CAAAC,SAAA,EAAAC,SAAA,CAAkC;AAC3C,CAAC","names":["$splice0","$capture1","$capture2","skipped"],"ignoreList":[],"sources":["render/script-bound-tag-capture.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "capture", key: "Badge$1ucdo9xptlavg$2" },
    { kind: "capture", key: "count$1ucdo9xptlavg$0" },
  ],
  dependencies: [],
  scope: "module",
};
const $module_5 = {
  id: "1ucdo9xptlavg:23:17",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = ($capture0, $capture1) => (0, web_1.createComponent)($capture0, {\n    get n() {\n        return $capture1() + 100;\n    }\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAsBoB,CAAAA,SAAA,EAAAC,SAAA,KAAAC,yBAAA,EAACF,SAAK;IAAA,IAACG,CAACA;QAAA,OAAEF,SAAK,EAAE,GAAG,GAAG;IAAA;CAAA,CAAI","names":["$capture0","$capture1","_$createComponent","n"],"ignoreList":[],"sources":["render/script-bound-tag-capture.test.tsx"]}',
  params: [
    { kind: "capture", key: "Badge$1ucdo9xptlavg$2" },
    { kind: "capture", key: "count$1ucdo9xptlavg$0" },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_6 = {
  id: "1ucdo9xptlavg:25:9",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<section>`);\nexports.default = ($splice0, $capture1, $capture2) => (() => {\n    var _el$ = _tmpl$();\n    (0, web_2.insert)(_el$, () => $splice0($capture1, $capture2));\n    return _el$;\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBAwBY,CAAAA,QAAA,EAAAC,SAAA,EAAAC,SAAA;IAAA,IAAAC,IAAA,GAAAC,MAAA;IAAAC,gBAAA,EAAAF,IAAA,QAAUH,QAAA,CAAAC,SAAA,EAAAC,SAAA,CAAmC;IAAA,OAAAC,IAAA;AAAA,IAAW","names":["$splice0","$capture1","$capture2","_el$","_tmpl$","_$insert"],"ignoreList":[],"sources":["render/script-bound-tag-capture.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "capture", key: "Badge$1ucdo9xptlavg$2" },
    { kind: "capture", key: "count$1ucdo9xptlavg$0" },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_7 = {
  id: "1ucdo9xptlavg:25:24",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = ($capture0, $capture1) => (0, web_1.createComponent)($capture0, {\n    get n() {\n        return $capture1() + 1000;\n    }\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAwB2B,CAAAA,SAAA,EAAAC,SAAA,KAAAC,yBAAA,EAACF,SAAK;IAAA,IAACG,CAACA;QAAA,OAAEF,SAAK,EAAE,GAAG,IAAI;IAAA;CAAA,CAAI","names":["$capture0","$capture1","_$createComponent","n"],"ignoreList":[],"sources":["render/script-bound-tag-capture.test.tsx"]}',
  params: [
    { kind: "capture", key: "Badge$1ucdo9xptlavg$2" },
    { kind: "capture", key: "count$1ucdo9xptlavg$0" },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_8 = {
  id: "1ucdo9xptlavg:27:10",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = ($splice0, $capture1, $capture2) => ($Solid => (0, web_1.createComponent)($Solid.For, {\n    each: [1, 2],\n    children: m => (0, web_1.createComponent)($capture1, {\n        get n() {\n            return m * $capture2();\n        }\n    })\n}))($splice0($capture1, $capture2));\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBA0Ba,CAAAA,QAAA,EAAAC,SAAA,EAAAC,SAAA,KACH,CAAAC,MAAA,IAAAC,yBAAA,EAACD,MAAM,CAACE,GAAG;IAACC,IAAI,EAAE,CAAC,CAAC,EAAE,CAAC,CAAC;IAAAC,QAAA,EACpBC,CAAS,IAAAJ,yBAAA,EAAMH,SAAK;QAAA,IAACQ,CAACA;YAAA,OAAED,CAAC,GAAGN,SAAK,EAAE;QAAA;KAAA;CAAI,CAC9B,EAFZF,QAAA,CAAAC,SAAA,EAAAC,SAAA,CAAM,CAGR","names":["$splice0","$capture1","$capture2","$Solid","_$createComponent","For","each","children","m","n"],"ignoreList":[],"sources":["render/script-bound-tag-capture.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "capture", key: "Badge$1ucdo9xptlavg$2" },
    { kind: "capture", key: "count$1ucdo9xptlavg$0" },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_9 = {
  id: "1ucdo9xptlavg:42:4",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($ScriptBoundTagCapture => (0, web_1.createComponent)($ScriptBoundTagCapture, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAyCOA,QAAA,KAAAC,sBAAA,IAAAC,yBAAA,EAACD,sBAAsB,KAAG,EAAzBD,QAAA,EAAsB,CAAG","names":["$splice0","$ScriptBoundTagCapture","_$createComponent"],"ignoreList":[],"sources":["render/script-bound-tag-capture.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_10 = {
  id: "1ucdo9xptlavg:49:27",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($ScriptBoundTagCapture => (0, web_1.createComponent)($ScriptBoundTagCapture, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAgD8BA,QAAA,KAAAC,sBAAA,IAAAC,yBAAA,EAACD,sBAAsB,KAAG,EAAzBD,QAAA,EAAsB,CAAG","names":["$splice0","$ScriptBoundTagCapture","_$createComponent"],"ignoreList":[],"sources":["render/script-bound-tag-capture.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const Solid = cs.create($module_1, []);
// A tag naming a function an enclosing script holds. The nested script captures
// it the way it captures any binding, and calls it as a component: once, with
// its props read on access.
const ScriptBoundTagCapture = cs.create($module_2, [
  Solid,
  cs.create($module_3, []),
  cs.create($module_4, [cs.create($module_5, [])]),
  cs.create($module_6, [cs.create($module_7, [])]),
  cs.create($module_8, [Solid]),
]);
it("scriptBoundTagCapture", async (t) => {
  await snapshotCase(
    t,
    "scriptBoundTagCapture",
    cs.create($module_9, [ScriptBoundTagCapture]),
  );
});
describe("a tag naming a function the script holds", () => {
  it("calls one an enclosing script holds, however the call is nested", async () => {
    const { container } = render(
      await evaluate(() => cs.create($module_10, [ScriptBoundTagCapture])),
    );
    const badges = () => [...container.querySelectorAll("b")];
    const before = badges();
    const texts = () => badges().map((b) => b.textContent);
    assert.deepEqual(texts(), ["n 0", "n 100", "n 1000", "n 0", "n 0"]);
    await userEvent.click(screen.getByRole("button", { name: "more" }));
    assert.deepEqual(texts(), ["n 1", "n 101", "n 1001", "n 1", "n 2"]);
    assert.deepEqual(badges(), before, "the same <b>s");
  });
});
