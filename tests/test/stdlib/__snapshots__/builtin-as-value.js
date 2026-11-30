import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "1njvpy738v7g3:12:23",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => () => {\n    const floor = Math.floor;\n    const apply = (f, n) => f(n);\n    return floor(3.5) + apply(Math.ceil, 3.5);\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAW0B;IACxB,MAAMA,KAAK,GAAGC,IAAI,CAACD,KAAK;IACxB,MAAME,KAAK,GAAGA,CAACC,CAAwB,EAAEC,CAAS,KAAKD,CAAC,CAACC,CAAC,CAAC;IAC3D,OAAOJ,KAAK,CAAC,GAAG,CAAC,GAAGE,KAAK,CAACD,IAAI,CAACI,IAAI,EAAE,GAAG,CAAC;AAC3C,CAAC","names":["floor","Math","apply","f","n","ceil"],"ignoreList":[],"sources":["stdlib/builtin-as-value.test.tsx"]}',
  dependencies: [],
  params: [],
  kind: "function",
  scope: "module",
};
const $module1 = {
  id: "1njvpy738v7g3:19:42",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAkB6CA,QAAA,IAAAA,QAAA,EAAe,EAAE","names":["$splice0"],"ignoreList":[],"sources":["stdlib/builtin-as-value.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
// A builtin is a value, not only a callee. The compiler folds `Math.floor`
// into one whole name the client answers — there is no `Math` for a read to
// yield — and that name stands wherever a value does: bound to a variable,
// and handed to something that calls it.
//
// The `math` case reads `Math.PI` as a value too, but a constant is the easy
// half of this. What a builtin *function* is read as has to arrive callable.
const builtinAsValue = cs.create($module0, []);
it("builtinAsValue", async (t) => {
  await snapshotCase(
    t,
    "builtinAsValue",
    cs.create($module1, [builtinAsValue]),
  );
});
