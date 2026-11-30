import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "2tb4ual5x3dx5:8:33",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => () => {\n    let n = 0;\n    n = 1;\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAOoC;IAClC,IAAIA,CAAC,GAAG,CAAC;IACTA,CAAC,GAAG,CAAC;AACP,CAAC","names":["n"],"ignoreList":[],"sources":["control-flow/handler-object.test.tsx"]}',
  dependencies: [],
  params: [],
  kind: "function",
  scope: "module",
};
const $module1 = {
  id: "2tb4ual5x3dx5:13:44",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => id => {\n    $splice0()();\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAY+CA,QAAA,IAACC,EAAU;IACxDD,QAAA,EAAK,EAAE;AACT,CAAC","names":["$splice0","id"],"ignoreList":[],"sources":["control-flow/handler-object.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "function",
  scope: "module",
};
const $module2 = {
  id: "2tb4ual5x3dx5:17:22",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1) => () => {\n    const handlers = {\n        tap: $splice0(),\n        hold: $splice1()\n    };\n    return handlers;\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAgByB,CAAAA,QAAA,EAAAC,QAAA;IACvB,MAAMC,QAAQ,GAAG;QACfC,GAAG,EAAEH,QAAA,EAAM;QACXI,IAAI,EAAEH,QAAA;KACP;IACD,OAAOC,QAAQ;AACjB,CAAC","names":["$splice0","$splice1","handlers","tap","hold"],"ignoreList":[],"sources":["control-flow/handler-object.test.tsx"]}',
  dependencies: [],
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  kind: "function",
  scope: "module",
};
const $module3 = {
  id: "2tb4ual5x3dx5:26:41",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAyB4CA,QAAA,IAAAA,QAAA,EAAc,EAAE","names":["$splice0"],"ignoreList":[],"sources":["control-flow/handler-object.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
// Handlers — action arrows — are values: an object carries them, and
// storing one is not calling it.
const beep = cs.create($module0, []);
const onTap = cs.create($module1, [beep]);
const handlerObject = cs.create($module2, [onTap, onTap]);
it("handlerObject", async (t) => {
  await snapshotCase(t, "handlerObject", cs.create($module3, [handlerObject]));
});
