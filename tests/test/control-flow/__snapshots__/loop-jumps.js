import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "2f9olh8bsl91l:8:18",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => () => {\n    let out = "";\n    for (let i = 0; i < 5; i = i + 1) {\n        if (i === 1) {\n            continue;\n        }\n        while (true) {\n            out = out + i;\n            break;\n        }\n        if (i === 3) {\n            break;\n        }\n    }\n    return out;\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAOqB;IACnB,IAAIA,GAAG,GAAG,EAAE;IACZ,KAAK,IAAIC,CAAC,GAAG,CAAC,EAAEA,CAAC,GAAG,CAAC,EAAEA,CAAC,GAAGA,CAAC,GAAG,CAAC,EAAE;QAChC,IAAIA,CAAC,KAAK,CAAC,EAAE;YACX;QACF;QACA,OAAO,IAAI,EAAE;YACXD,GAAG,GAAGA,GAAG,GAAGC,CAAC;YACb;QACF;QACA,IAAIA,CAAC,KAAK,CAAC,EAAE;YACX;QACF;IACF;IACA,OAAOD,GAAG;AACZ,CAAC","names":["out","i"],"ignoreList":[],"sources":["control-flow/loop-jumps.test.tsx"]}',
  dependencies: [],
  params: [],
  kind: "function",
  scope: "module",
};
const $module1 = {
  id: "2f9olh8bsl91l:26:37",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAyBwCA,QAAA,IAAAA,QAAA,EAAU,EAAE","names":["$splice0"],"ignoreList":[],"sources":["control-flow/loop-jumps.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
// `continue` runs the update before the next turn — a loop that skipped it
// would never end — and each jump means the loop it is written in, the inner
// one here.
const loopJumps = cs.create($module0, []);
it("loopJumps", async (t) => {
  await snapshotCase(t, "loopJumps", cs.create($module1, [loopJumps]));
});
