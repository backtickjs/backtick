import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "1arlv4jhrldoe:21:15",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => () => {\n    const stop = window.clearInterval;\n    const repeating = window.setInterval(() => 0, 1000);\n    stop(repeating);\n    window.clearTimeout(window.setTimeout(() => 0, 1000));\n    return "cleared";\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAoBkB;IAChB,MAAMA,IAAI,GAAGC,MAAM,CAACC,aAAa;IACjC,MAAMC,SAAS,GAAGF,MAAM,CAACG,WAAW,CAAC,MAAM,CAAC,EAAE,IAAI,CAAC;IACnDJ,IAAI,CAACG,SAAS,CAAC;IACfF,MAAM,CAACI,YAAY,CAACJ,MAAM,CAACK,UAAU,CAAC,MAAM,CAAC,EAAE,IAAI,CAAC,CAAC;IACrD,OAAO,SAAS;AAClB,CAAC","names":["stop","window","clearInterval","repeating","setInterval","clearTimeout","setTimeout"],"ignoreList":[],"sources":["stdlib/timers.test.tsx"]}',
  dependencies: [],
  params: [],
  kind: "function",
  scope: "module",
};
const $module1 = {
  id: "1arlv4jhrldoe:30:34",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA6BqCA,QAAA,IAAAA,QAAA,EAAO,EAAE","names":["$splice0"],"ignoreList":[],"sources":["stdlib/timers.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
// A clock, which is the platform's rather than the language's: a script reaches
// one by splicing the browser's `window`, the same as anything else a platform
// hands over.
//
// And the shape of a member read off a handle. `window.clearInterval` is
// read as a value and handed on, which is what a name has to survive being —
// the call site below reaches it through a variable, not through the window.
//
// An action rather than a value, and not by preference: starting a timer is a
// side effect, and a script that returns one cannot have those. Which is
// where a timer is started anyway — a handler is an action.
//
// Started and stopped in the one body, so nothing is left ticking after this
// is evaluated: what it pins is the lowering and the names, not the waiting.
// And either clear cancels either kind, which is why one of them is reached
// through the other's id.
const timers = cs.create($module0, []);
it("timers", async (t) => {
  await snapshotCase(t, "timers", cs.create($module1, [timers]));
});
