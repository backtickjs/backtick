import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "bg60wbiwj07m:8:33",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => () => {\n    const counter = {\n        count: 0\n    };\n    const bump = $splice0(counter);\n    bump();\n    bump();\n    return counter.count;\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAOoCA,QAAA;IAClC,MAAMC,OAAO,GAAG;QAAEC,KAAK,EAAE;KAAG;IAC5B,MAAMC,IAAI,GAAGH,QAAA,CAAAC,OAAA,CAEV;IACHE,IAAI,EAAE;IACNA,IAAI,EAAE;IACN,OAAOF,OAAO,CAACC,KAAK;AACtB,CAAC","names":["$splice0","counter","count","bump"],"ignoreList":[],"sources":["captures/captured-object-assignment.test.tsx"]}',
  params: [{ kind: "splice", bindings: ["counter$bg60wbiwj07m$0"] }],
  dependencies: [],
  scope: "module",
};
const $module_2 = {
  id: "bg60wbiwj07m:10:17",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $capture0 => () => {\n    $capture0.count += 1;\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBASoBA,SAAA;IAChBA,SAAO,CAACC,KAAK,IAAI,CAAC;AACpB,CAAC","names":["$capture0","count"],"ignoreList":[],"sources":["captures/captured-object-assignment.test.tsx"]}',
  params: [{ kind: "capture", key: "counter$bg60wbiwj07m$0" }],
  dependencies: [],
  scope: "module",
};
const $module_3 = {
  id: "bg60wbiwj07m:22:4",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAqBOA,QAAA,IAAAA,QAAA,EAAyB,EAAE","names":["$splice0"],"ignoreList":[],"sources":["captures/captured-object-assignment.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
// A nested script captures a variable's value, and an object's value is a
// reference: assigning to a member of a captured object writes the one object
// the enclosing script holds.
const capturedObjectAssignment = cs.create($module_1, [
  cs.create($module_2, []),
]);
it("capturedObjectAssignment", async (t) => {
  await snapshotCase(
    t,
    "capturedObjectAssignment",
    cs.create($module_3, [capturedObjectAssignment]),
  );
});
