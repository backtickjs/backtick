import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "3vngn2d69n691:10:44",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1) => $splice0().small + $splice1().small;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAS+C,CAAAA,QAAA,EAAAC,QAAA,KAAAD,QAAA,EAAM,CAACE,KAAK,GAAGD,QAAA,EAAM,CAACC,KAAK","names":["$splice0","$splice1","small"],"ignoreList":[],"sources":["splices/spliced-namespace.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
var sizes;
(function (sizes) {
  sizes.small = 1;
})(sizes || (sizes = {}));
it("splicedNamespace", async (t) => {
  await snapshotCase(
    t,
    "splicedNamespace",
    cs.create($module_1, [sizes, sizes]),
  );
});
