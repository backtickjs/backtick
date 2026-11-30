import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "bp4pnw750tok:9:20",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => () => {\n    const base = {\n        a: 1,\n        b: 2\n    };\n    const name = "b";\n    return {\n        ...base,\n        [name]: 9,\n        ["c" + "d"]: 3,\n        a: 4\n    };\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAQuB;IACrB,MAAMA,IAAI,GAAG;QAAEC,CAAC,EAAE,CAAC;QAAEC,CAAC,EAAE;KAAG;IAC3B,MAAMC,IAAI,GAAG,GAAG;IAChB,OAAO;QACL,GAAGH,IAAI;QACP,CAACG,IAAI,GAAG,CAAC;QACT,CAAC,GAAG,GAAG,GAAG,GAAG,CAAC;QACdF,CAAC,EAAE;KACJ;AACH,CAAC","names":["base","a","b","name"],"ignoreList":[],"sources":["objects/computed-key.test.tsx"]}',
  dependencies: [],
  params: [],
  kind: "function",
  scope: "module",
};
const $module1 = {
  id: "bp4pnw750tok:21:39",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAoB0CA,QAAA,IAAAA,QAAA,EAAY,EAAE","names":["$splice0"],"ignoreList":[],"sources":["objects/computed-key.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
// A key computed while the script runs. A literal that holds one is
// `Object.fromEntries` over its pairs, as one a spread runs through is: its
// key has no text to ship as data. Keys are evaluated in order, and a later
// one wins in the place the first took.
const computedKey = cs.create($module0, []);
it("computedKey", async (t) => {
  await snapshotCase(t, "computedKey", cs.create($module1, [computedKey]));
});
