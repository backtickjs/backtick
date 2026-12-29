import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "2wpi95ak09sey",
  code: "(module, exports, require) => {\nexports.default = () => () => {\n    let n = 0;\n    n = 1;\n};\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBAOoC;IAClC,IAAIA,CAAC,GAAG,CAAC;IACTA,CAAC,GAAG,CAAC;AACP,CAAC","names":["n"],"ignoreList":[],"sources":["control-flow/handler-object.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "module",
};
const $module_2 = {
  id: "1gkhxt85zdevk",
  code: "(module, exports, require) => {\nexports.default = $splice0 => id => {\n    $splice0()();\n};\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBAY+CA,QAAA,IAACC,EAAU;IACxDD,QAAA,EAAK,EAAE;AACT,CAAC","names":["$splice0","id"],"ignoreList":[],"sources":["control-flow/handler-object.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "module",
};
const $module_3 = {
  id: "6v3wh1dawbi8",
  code: "(module, exports, require) => {\nexports.default = ($splice0, $splice1) => () => {\n    const handlers = {\n        tap: $splice0(),\n        hold: $splice1()\n    };\n    return handlers;\n};\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBAgByB,CAAAA,QAAA,EAAAC,QAAA;IACvB,MAAMC,QAAQ,GAAG;QACfC,GAAG,EAAEH,QAAA,EAAM;QACXI,IAAI,EAAEH,QAAA;KACP;IACD,OAAOC,QAAQ;AACjB,CAAC","names":["$splice0","$splice1","handlers","tap","hold"],"ignoreList":[],"sources":["control-flow/handler-object.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "module",
};
const $module_4 = {
  id: "20dkzgxmolyy0",
  code: "(module, exports, require) => {\nexports.default = $splice0 => $splice0()();\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBAyB4CA,QAAA,IAAAA,QAAA,EAAc,EAAE","names":["$splice0"],"ignoreList":[],"sources":["control-flow/handler-object.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
// Handlers — action arrows — are values: an object carries them, and
// storing one is not calling it.
const beep = cs.create($module_1, []);
const onTap = cs.create($module_2, [beep]);
const handlerObject = cs.create($module_3, [onTap, onTap]);
it("handlerObject", async (t) => {
  await snapshotCase(t, "handlerObject", cs.create($module_4, [handlerObject]));
});
