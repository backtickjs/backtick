import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "1fr0z125uzts7:7:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => () => {\n    const prices = {\n        apple: 1,\n        pear: 2\n    };\n    return {\n        values: Object.values(prices),\n        holds: [Object.hasOwn(prices, "pear"), Object.hasOwn(prices, "plum")]\n    };\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAMwB;IACtB,MAAMA,MAAM,GAAG;QAAEC,KAAK,EAAE,CAAC;QAAEC,IAAI,EAAE;KAAG;IACpC,OAAO;QACLC,MAAM,EAAEC,MAAM,CAACD,MAAM,CAACH,MAAM,CAAC;QAC7BK,KAAK,EAAE,CAACD,MAAM,CAACE,MAAM,CAACN,MAAM,EAAE,MAAM,CAAC,EAAEI,MAAM,CAACE,MAAM,CAACN,MAAM,EAAE,MAAM,CAAC;KACrE;AACH,CAAC","names":["prices","apple","pear","values","Object","holds","hasOwn"],"ignoreList":[],"sources":["stdlib/object-values.test.tsx"]}',
  dependencies: [],
  params: [],
  kind: "function",
  scope: "module",
};
const $module1 = {
  id: "1fr0z125uzts7:16:40",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAe2CA,QAAA,IAAAA,QAAA,EAAa,EAAE","names":["$splice0"],"ignoreList":[],"sources":["stdlib/object-values.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
// An object's values in key order, and whether it holds a key: the check a
// script would otherwise write as `Object.keys(o).includes(k)`.
const objectValues = cs.create($module0, []);
it("objectValues", async (t) => {
  await snapshotCase(t, "objectValues", cs.create($module1, [objectValues]));
});
