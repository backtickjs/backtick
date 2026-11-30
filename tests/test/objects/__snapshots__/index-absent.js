import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "eomlnwzf8okn:10:20",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => () => {\n    const names = ["zero", "one"];\n    const missing = $splice0()["nowhere"] ?? "gone";\n    return names[1] + "/" + missing;\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBASuBA,QAAA;IACrB,MAAMC,KAAK,GAAG,CAAC,MAAM,EAAE,KAAK,CAAC;IAC7B,MAAMC,OAAO,GAAGF,QAAA,EAAQ,CAAC,SAAS,CAAC,IAAI,MAAM;IAC7C,OAAOC,KAAK,CAAC,CAAC,CAAC,GAAG,GAAG,GAAGC,OAAO;AACjC,CAAC","names":["$splice0","names","missing"],"ignoreList":[],"sources":["objects/index-absent.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "function",
  scope: "module",
};
const $module1 = {
  id: "eomlnwzf8okn:17:39",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAgB0CA,QAAA,IAAAA,QAAA,EAAY,EAAE","names":["$splice0"],"ignoreList":[],"sources":["objects/index-absent.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
// A key an object hasn't got reads as the language's one absent value. A
// record's member reads as `string | null` — a record says nothing about which
// keys it has — so this one is answered rather than assumed.
const answers = { here: "yes" };
const indexAbsent = cs.create($module0, [answers]);
it("indexAbsent", async (t) => {
  await snapshotCase(t, "indexAbsent", cs.create($module1, [indexAbsent]));
});
