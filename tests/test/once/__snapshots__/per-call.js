import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "1qd6qa5k6up8j:9:9",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    label: "box"\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAQY,OAAC;IAAEA,KAAK,EAAE;CAAO,CAAC","names":["label"],"ignoreList":[],"sources":["once/per-call.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "function",
};
const $module_2 = {
  id: "1qd6qa5k6up8j:16:35",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1, $splice2, $splice3) => [$splice0() === $splice1(), $splice2() === $splice3()];\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAesC,CAAAA,QAAA,EAAAC,QAAA,EAAAC,QAAA,EAAAC,QAAA,MAACH,QAAA,EAAE,KAAKC,QAAA,EAAE,EAAEC,QAAA,EAAE,KAAKC,QAAA,EAAE,CAAC","names":["$splice0","$splice1","$splice2","$splice3"],"ignoreList":[],"sources":["once/per-call.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
// Each run of a `cs` line is one value, as each call of a host function that
// makes an object is one object: two calls make two, and one spliced twice is
// one. Two values of one script are two constants of one module.
function box() {
  return cs.create($module_1, []);
}
const a = box();
const b = box();
it("perCall", async (t) => {
  await snapshotCase(t, "perCall", cs.create($module_2, [a, a, a, b]));
});
