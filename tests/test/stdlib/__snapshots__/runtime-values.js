import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "1eany0mypxz6m:9:4",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1) => ({\n    list: $splice0(),\n    obj: $splice1()\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAQO,CAAAA,QAAA,EAAAC,QAAA,MAAC;IACFC,IAAI,EAAEF,QAAA,EAAyB;IAC/BG,GAAG,EAAEF,QAAA;CACN,CAAC","names":["$splice0","$splice1","list","obj"],"ignoreList":[],"sources":["stdlib/runtime-values.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
it("runtimeValues", async (t) => {
  await snapshotCase(
    t,
    "runtimeValues",
    cs.create($module_1, [[1, "two", true, null], { k: 3 }]),
  );
});
