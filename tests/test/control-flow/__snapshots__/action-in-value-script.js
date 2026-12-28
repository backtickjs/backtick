import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "1xzhsy4wpo5su:8:47",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => () => {\n    const x = 1;\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAOkD;IAChD,MAAMA,CAAC,GAAG,CAAC;AACb,CAAC","names":["x"],"ignoreList":[],"sources":["control-flow/action-in-value-script.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "module",
};
const $module_2 = {
  id: "1xzhsy4wpo5su:12:33",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => () => {\n    let n = 0;\n    n = 1;\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAWoC;IAClC,IAAIA,CAAC,GAAG,CAAC;IACTA,CAAC,GAAG,CAAC;AACP,CAAC","names":["n"],"ignoreList":[],"sources":["control-flow/action-in-value-script.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "module",
};
const $module_3 = {
  id: "1xzhsy4wpo5su:21:4",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1) => b => {\n    let n = 0;\n    $splice0()();\n    if (b) {\n        $splice1()();\n        n = 1;\n    }\n    return n;\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAoBO,CAAAA,QAAA,EAAAC,QAAA,KAACC,CAAU;IACZ,IAAIC,CAAC,GAAG,CAAC;IACTH,QAAA,EAAmB,EAAE;IACrB,IAAIE,CAAC,EAAE;QACLD,QAAA,EAAK,EAAE;QACPE,CAAC,GAAG,CAAC;IACP;IACA,OAAOA,CAAC;AACV,CAAC","names":["$splice0","$splice1","b","n"],"ignoreList":[],"sources":["control-flow/action-in-value-script.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
// A script that returns a value may still run code that only does
// something: a function, called.
const valueScriptEffects = cs.create($module_1, []);
const ping = cs.create($module_2, []);
it("actionInValueScript", async (t) => {
  await snapshotCase(
    t,
    "actionInValueScript",
    cs.create($module_3, [valueScriptEffects, ping]),
  );
});
