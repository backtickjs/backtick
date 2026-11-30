import { cs } from "@backtickjs/core";
const $module0 = {
  id: "37wfkk173oj25:5:24",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => (() => {\n    const i = 0;\n    i++;\n    return i;\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAI2B,OAAC;IAC1B,MAAMA,CAAC,GAAG,CAAC;IAEXA,CAAC,EAAE;IACH,OAAOA,CAAC;AACV,CAAC,GAAG","names":["i"],"ignoreList":[],"sources":["typecheck-errors/step-operand.test.tsx"]}',
  dependencies: [],
  params: [],
  kind: "expression",
  scope: "module",
};
const $module1 = {
  id: "37wfkk173oj25:12:20",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => (() => {\n    let s = "a";\n    s++;\n    return s;\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAWuB,OAAC;IACtB,IAAIA,CAAC,GAAG,GAAG;IAEXA,CAAC,EAAE;IACH,OAAOA,CAAC;AACV,CAAC,GAAG","names":["s"],"ignoreList":[],"sources":["typecheck-errors/step-operand.test.tsx"]}',
  dependencies: [],
  params: [],
  kind: "expression",
  scope: "module",
};
// A step is checked as TypeScript checks one: a number, in a variable that
// isn't `const`.
export const constant = cs.create($module0, []);
export const text = cs.create($module1, []);
