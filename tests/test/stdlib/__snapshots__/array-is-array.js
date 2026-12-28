import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "1mxnm4uy9wjjx:7:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => () => {\n    return [Array.isArray([]), Array.isArray([1, 2]), Array.isArray("ab"), Array.isArray({\n            length: 0\n        }), Array.isArray(null)];\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAMwB;IACtB,OAAO,CACLA,KAAK,CAACC,OAAO,CAAC,EAAE,CAAC,EACjBD,KAAK,CAACC,OAAO,CAAC,CAAC,CAAC,EAAE,CAAC,CAAC,CAAC,EACrBD,KAAK,CAACC,OAAO,CAAC,IAAI,CAAC,EACnBD,KAAK,CAACC,OAAO,CAAC;YAAEC,MAAM,EAAE;SAAG,CAAC,EAC5BF,KAAK,CAACC,OAAO,CAAC,IAAI,CAAC,CACpB;AACH,CAAC","names":["Array","isArray","length"],"ignoreList":[],"sources":["stdlib/array-is-array.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "module",
};
const $module_2 = {
  id: "1mxnm4uy9wjjx:18:40",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAiB2CA,QAAA,IAAAA,QAAA,EAAa,EAAE","names":["$splice0"],"ignoreList":[],"sources":["stdlib/array-is-array.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
// Any value may be asked about, and only an array answers true: a string has
// a length and indexes, and is still not one.
const arrayIsArray = cs.create($module_1, []);
it("arrayIsArray", async (t) => {
  await snapshotCase(t, "arrayIsArray", cs.create($module_2, [arrayIsArray]));
});
