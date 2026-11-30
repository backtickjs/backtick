import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "mh6adv6p7utx:9:16",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<span>Hi`);\nexports.default = () => () => {\n    return _tmpl$();\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;kBAQmB;IACjB,OAAAA,MAAA;AACF,CAAC","names":["_tmpl$"],"ignoreList":[],"sources":["stdlib/string-from-code-point.test.tsx"]}',
  dependencies: ["solid-js/web"],
  params: [],
  kind: "function",
  scope: "module",
};
const $module1 = {
  id: "mh6adv6p7utx:14:35",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Written => (0, web_1.createComponent)($Written, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAasCA,QAAA,KAAAC,QAAA,IAAAC,yBAAA,EAACD,QAAQ,KAAG,EAAXD,QAAA,EAAQ,CAAG","names":["$splice0","$Written","_$createComponent"],"ignoreList":[],"sources":["stdlib/string-from-code-point.test.tsx"]}',
  dependencies: ["solid-js/web"],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
// A namespace static taking a rest parameter, so the whole of the call crosses
// as one name and a list of arguments — `String` is the front of the name and
// never a value read off. Called with none, which the schema says answers with
// the empty string rather than refusing the way an empty `Math.min` does.
const Written = cs.create($module0, []);
it("Written", async (t) => {
  await snapshotCase(t, "Written", cs.create($module1, [Written]));
});
