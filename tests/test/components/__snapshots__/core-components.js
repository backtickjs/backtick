import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "dkteno9fvvcf:9:4",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div style=padding:8px><span style=font-size:12px>hi</span><img src=https://example.com/a.png>`);\nexports.default = () => (() => {\n    var _el$ = _tmpl$(), _el$2 = _el$.firstChild;\n    _el$2.$$click = () => { };\n    return _el$;\n})();\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBAQO;IAAA,IAAAA,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA;IAAAD,KAAA,CAAAE,OAAA,GAEwC,QAAO,CAAC;IAAA,OAAAJ,IAAA;AAAA,IAKlD;AAAAK,wBAAA","names":["_el$","_tmpl$","_el$2","firstChild","$$click","_$delegateEvents"],"ignoreList":[],"sources":["components/core-components.test.tsx"]}',
  params: [],
  dependencies: ["solid-js/web"],
  scope: "function",
};
it("coreComponents", async (t) => {
  await snapshotCase(t, "coreComponents", cs.create($module_1, []));
});
