import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { evaluate } from "../evaluate.ts";
const $module0 = {
  id: "1to7eigir6y34:6:13",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => value => [value, value];\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAKgB,MAAKA,KAAQ,IAAa,CAACA,KAAK,EAAEA,KAAK,CAAC","names":["value"],"ignoreList":[],"sources":["expressions/instantiation-expression.test.tsx"]}',
  dependencies: [],
  params: [],
  kind: "function",
  scope: "module",
};
const $module1 = {
  id: "1to7eigir6y34:8:16",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => () => {\n    function wrap(value) {\n        return [value];\n    }\n    const wrapNumber = wrap;\n    return wrapNumber(1);\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAOmB;IACjB,SAASA,IAAIA,CAAIC,KAAQ;QACvB,OAAO,CAACA,KAAK,CAAC;IAChB;IACA,MAAMC,UAAU,GAAGF,IAAY;IAC/B,OAAOE,UAAU,CAAC,CAAC,CAAC;AACtB,CAAC","names":["wrap","value","wrapNumber"],"ignoreList":[],"sources":["expressions/instantiation-expression.test.tsx"]}',
  dependencies: [],
  params: [],
  kind: "function",
  scope: "module",
};
const $module2 = {
  id: "1to7eigir6y34:16:22",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => () => {\n    const pairString = $splice0();\n    return pairString("a");\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAeyBA,QAAA;IACvB,MAAMC,UAAU,GAAGD,QAAA,EAAa;IAChC,OAAOC,UAAU,CAAC,GAAG,CAAC;AACxB,CAAC","names":["$splice0","pairString"],"ignoreList":[],"sources":["expressions/instantiation-expression.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "function",
  scope: "module",
};
const $module3 = {
  id: "1to7eigir6y34:24:33",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAuBoCA,QAAA,IAAAA,QAAA,EAAQ,EAAE","names":["$splice0"],"ignoreList":[],"sources":["expressions/instantiation-expression.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
const $module4 = {
  id: "1to7eigir6y34:29:33",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA4BoCA,QAAA,IAAAA,QAAA,EAAc,EAAE","names":["$splice0"],"ignoreList":[],"sources":["expressions/instantiation-expression.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
const pair = cs.create($module0, []);
const wrapOwn = cs.create($module1, []);
const pairOfStrings = cs.create($module2, [pair]);
// `f<T>`, a function given its type arguments without a call: a value.
describe("an instantiation expression", () => {
  it("names a script's own function", async () => {
    const value = await evaluate(cs.create($module3, [wrapOwn]));
    assert.deepEqual(value, [1]);
  });
  it("names a splice", async () => {
    const value = await evaluate(cs.create($module4, [pairOfStrings]));
    assert.deepEqual(value, ["a", "a"]);
  });
});
