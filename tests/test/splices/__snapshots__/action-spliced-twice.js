import assert from "node:assert/strict";
import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "1bry8dlsugwwt:8:12",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => () => {\n    window.console.log("logged");\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAOe;IACbA,MAAM,CAACC,OAAO,CAACC,GAAG,CAAC,QAAQ,CAAC;AAC9B,CAAC","names":["window","console","log"],"ignoreList":[],"sources":["splices/action-spliced-twice.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "module",
};
const $module_2 = {
  id: "1bry8dlsugwwt:12:17",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1) => () => {\n    $splice0()();\n    $splice1()();\n    return "logged";\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAWoB,CAAAA,QAAA,EAAAC,QAAA;IAClBD,QAAA,EAAI,EAAE;IACNC,QAAA,EAAI,EAAE;IACN,OAAO,QAAQ;AACjB,CAAC","names":["$splice0","$splice1"],"ignoreList":[],"sources":["splices/action-spliced-twice.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "module",
};
const $module_3 = {
  id: "1bry8dlsugwwt:25:19",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAwBsBA,QAAA,IAAAA,QAAA,EAAS,EAAE","names":["$splice0"],"ignoreList":[],"sources":["splices/action-spliced-twice.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
// Code run at each use is a function, called where it's used: one function,
// spliced twice and called twice, runs twice.
const log = cs.create($module_1, []);
const logTwice = cs.create($module_2, [log, log]);
it("a function spliced twice and called twice runs twice", async () => {
  const seen = [];
  const consoleLog = window.console.log;
  window.console.log = (...args) => {
    seen.push(args[0]);
  };
  try {
    await evaluate(cs.create($module_3, [logTwice]));
  } finally {
    window.console.log = consoleLog;
  }
  assert.deepEqual(seen, ["logged", "logged"]);
});
