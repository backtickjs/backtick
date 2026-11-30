import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "3uamaio0f69pf:9:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => 1;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAQc,OAAC","names":[],"ignoreList":[],"sources":["splices/diamond.test.tsx"]}',
  dependencies: [],
  params: [],
  kind: "expression",
  scope: "module",
};
const $module1 = {
  id: "3uamaio0f69pf:11:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1) => $splice0() + $splice1();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAUc,CAAAA,QAAA,EAAAC,QAAA,KAAAD,QAAA,EAAG,GAAGC,QAAA,EAAG","names":["$splice0","$splice1"],"ignoreList":[],"sources":["splices/diamond.test.tsx"]}',
  dependencies: [],
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  kind: "expression",
  scope: "module",
};
const $module2 = {
  id: "3uamaio0f69pf:13:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1) => $splice0() + $splice1();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAYc,CAAAA,QAAA,EAAAC,QAAA,KAAAD,QAAA,EAAG,GAAGC,QAAA,EAAG","names":["$splice0","$splice1"],"ignoreList":[],"sources":["splices/diamond.test.tsx"]}',
  dependencies: [],
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  kind: "expression",
  scope: "module",
};
const $module3 = {
  id: "3uamaio0f69pf:15:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1) => $splice0() + $splice1();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAcc,CAAAA,QAAA,EAAAC,QAAA,KAAAD,QAAA,EAAG,GAAGC,QAAA,EAAG","names":["$splice0","$splice1"],"ignoreList":[],"sources":["splices/diamond.test.tsx"]}',
  dependencies: [],
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  kind: "expression",
  scope: "module",
};
const $module4 = {
  id: "3uamaio0f69pf:17:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1) => $splice0() + $splice1();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAgBc,CAAAA,QAAA,EAAAC,QAAA,KAAAD,QAAA,EAAG,GAAGC,QAAA,EAAG","names":["$splice0","$splice1"],"ignoreList":[],"sources":["splices/diamond.test.tsx"]}',
  dependencies: [],
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  kind: "expression",
  scope: "module",
};
// Each level splices the level below it twice, so the composition graph is a
// diamond lattice with exponentially many root-to-leaf paths. Each splice is
// rendered where it stands, so the bundle's calls follow every path: 2^depth
// calls to the bottom level. Each script's module is still declared once.
const d0 = cs.create($module0, []);
const d1 = cs.create($module1, [d0, d0]);
const d2 = cs.create($module2, [d1, d1]);
const d3 = cs.create($module3, [d2, d2]);
const d4 = cs.create($module4, [d3, d3]);
it("diamond", async (t) => {
  await snapshotCase(t, "diamond", d4);
});
