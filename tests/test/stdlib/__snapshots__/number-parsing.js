import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "c99jc7tk7jt8:8:15",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<span>298.5`);\nexports.default = () => () => {\n    const whole = Number.parseInt("42px");\n    const based = Number.parseInt("ff", 16);\n    const fractional = Number.parseFloat("1.5");\n    return _tmpl$();\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;kBAOkB;IAChB,MAAMA,KAAK,GAAGC,MAAM,CAACC,QAAQ,CAAC,MAAM,CAAC;IACrC,MAAMC,KAAK,GAAGF,MAAM,CAACC,QAAQ,CAAC,IAAI,EAAE,EAAE,CAAC;IACvC,MAAME,UAAU,GAAGH,MAAM,CAACI,UAAU,CAAC,KAAK,CAAC;IAC3C,OAAAC,MAAA;AACF,CAAC","names":["whole","Number","parseInt","based","fractional","parseFloat","_tmpl$"],"ignoreList":[],"sources":["stdlib/number-parsing.test.tsx"]}',
  dependencies: ["solid-js/web"],
  params: [],
  kind: "function",
  scope: "module",
};
const $module1 = {
  id: "c99jc7tk7jt8:16:34",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Parsed => (0, web_1.createComponent)($Parsed, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAeqCA,QAAA,KAAAC,OAAA,IAAAC,yBAAA,EAACD,OAAO,KAAG,EAAVD,QAAA,EAAO,CAAG","names":["$splice0","$Parsed","_$createComponent"],"ignoreList":[],"sources":["stdlib/number-parsing.test.tsx"]}',
  dependencies: ["solid-js/web"],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
// A namespace static, reached the way `Math.floor` and `Array.from` are: the
// whole of `Number.parseInt` is one name the client answers, so `Number` is a
// front rather than a value and nothing is read off it.
const Parsed = cs.create($module0, []);
it("Parsed", async (t) => {
  await snapshotCase(t, "Parsed", cs.create($module1, [Parsed]));
});
