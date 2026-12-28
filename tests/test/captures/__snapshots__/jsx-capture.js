import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "njvzopgmpqpe:7:15",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => () => {\n    const x = 1;\n    return $splice0(x);\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAMkBA,QAAA;IAChB,MAAMC,CAAC,GAAG,CAAC;IACX,OAAOD,QAAA,CAAAC,CAAA,CAAiC;AAC1C,CAAC","names":["$splice0","x"],"ignoreList":[],"sources":["captures/jsx-capture.test.tsx"]}',
  params: [{ kind: "splice", bindings: ["x$njvzopgmpqpe$0"] }],
  dependencies: [],
  scope: "module",
};
const $module_2 = {
  id: "njvzopgmpqpe:9:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<span>`);\nexports.default = $capture0 => (() => {\n    var _el$ = _tmpl$();\n    _el$.$$click = () => $capture0;\n    return _el$;\n})();\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBAQcA,SAAA;IAAA,IAAAC,IAAA,GAAAC,MAAA;IAAAD,IAAA,CAAAE,OAAA,GAAe,MAAMH,SAAC;IAAA,OAAAC,IAAA;AAAA,IAAI;AAAAG,wBAAA","names":["$capture0","_el$","_tmpl$","$$click","_$delegateEvents"],"ignoreList":[],"sources":["captures/jsx-capture.test.tsx"]}',
  params: [{ kind: "capture", key: "x$njvzopgmpqpe$0" }],
  dependencies: ["solid-js/web"],
  scope: "module",
};
// A binding declared in an enclosing script and captured by a script spliced
// into it: the spliced script is handed `x` where it is called.
const script = cs.create($module_1, [cs.create($module_2, [])]);
it("jsxCapture", async (t) => {
  await snapshotCase(t, "jsxCapture", script);
});
