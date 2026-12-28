import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "3sx4yxth394zw:8:25",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => () => {\n    const rows = [1, 2, 3];\n    const first = rows.find(row => row > 1);\n    return first * 10;\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAO4B;IAC1B,MAAMA,IAAI,GAAG,CAAC,CAAC,EAAE,CAAC,EAAE,CAAC,CAAC;IACtB,MAAMC,KAAK,GAAGD,IAAI,CAACE,IAAI,CAAEC,GAAG,IAAKA,GAAG,GAAG,CAAC,CAAE;IAE1C,OAAOF,KAAK,GAAG,EAAE;AACnB,CAAC","names":["rows","first","find","row"],"ignoreList":[],"sources":["expressions/non-null-assertion.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "module",
};
const $module_2 = {
  id: "3sx4yxth394zw:16:44",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAe+CA,QAAA,IAAAA,QAAA,EAAiB,EAAE","names":["$splice0"],"ignoreList":[],"sources":["expressions/non-null-assertion.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
// A non-null assertion is the checker's alone, as `as` is: erased on the way
// to a bundle. `find` answers `number | undefined`; the script knows a row
// past 1 exists, and `!` says so.
const nonNullAssertion = cs.create($module_1, []);
it("nonNullAssertion", async (t) => {
  await snapshotCase(
    t,
    "nonNullAssertion",
    cs.create($module_2, [nonNullAssertion]),
  );
});
