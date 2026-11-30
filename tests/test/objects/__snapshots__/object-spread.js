import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "3k5mehvolfhlp:13:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => () => {\n    const base = {\n        a: 1,\n        b: 2\n    };\n    const over = {\n        b: 9\n    };\n    return {\n        ...base,\n        ...over,\n        c: 3\n    };\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAYwB;IACtB,MAAMA,IAAI,GAAG;QAAEC,CAAC,EAAE,CAAC;QAAEC,CAAC,EAAE;KAAG;IAC3B,MAAMC,IAAI,GAAG;QAAED,CAAC,EAAE;KAAG;IACrB,OAAO;QACL,GAAGF,IAAI;QACP,GAAGG,IAAI;QACPC,CAAC,EAAE;KACJ;AACH,CAAC","names":["base","a","b","over","c"],"ignoreList":[],"sources":["objects/object-spread.test.tsx"]}',
  dependencies: [],
  params: [],
  kind: "function",
  scope: "module",
};
const $module1 = {
  id: "3k5mehvolfhlp:24:40",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAuB2CA,QAAA,IAAAA,QAAA,EAAa,EAAE","names":["$splice0"],"ignoreList":[],"sources":["objects/object-spread.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
// A spread in an object literal, which the format cannot ship as the data it
// spells: an object in a value slot *is* its own keys and none of them is
// reserved, so there is nowhere to write "and every key of that one". A
// literal a spread runs through is `Object.fromEntries` over its pairs
// instead, the spread being `Object.entries` of what it spreads; a literal
// without one is data still.
//
// Later wins, both ways round, the way it does in the language this mirrors.
const objectSpread = cs.create($module0, []);
it("objectSpread", async (t) => {
  await snapshotCase(t, "objectSpread", cs.create($module1, [objectSpread]));
});
