import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "1b5zohs61bsqj:7:16",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<span>Hi\uD83D\uDE00`);\nexports.default = () => () => {\n    return _tmpl$();\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;kBAMmB;IACjB,OAAAA,MAAA;AAKF,CAAC","names":["_tmpl$"],"ignoreList":[],"sources":["stdlib/string-from-char-code.test.tsx"]}',
  dependencies: ["solid-js/web"],
  params: [],
  kind: "function",
  scope: "module",
};
const $module1 = {
  id: "1b5zohs61bsqj:16:35",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Written => (0, web_1.createComponent)($Written, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAesCA,QAAA,KAAAC,QAAA,IAAAC,yBAAA,EAACD,QAAQ,KAAG,EAAXD,QAAA,EAAQ,CAAG","names":["$splice0","$Written","_$createComponent"],"ignoreList":[],"sources":["stdlib/string-from-char-code.test.tsx"]}',
  dependencies: ["solid-js/web"],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
// UTF-16 code units rather than code points: a surrogate pair is two
// arguments, where `String.fromCodePoint` takes the one code point.
const Written = cs.create($module0, []);
it("Written", async (t) => {
  await snapshotCase(t, "Written", cs.create($module1, [Written]));
});
