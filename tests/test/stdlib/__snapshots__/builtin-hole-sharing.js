import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "xrfip7ve7z46:7:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAMiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["stdlib/builtin-hole-sharing.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "xrfip7ve7z46:9:59",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()(1)[0]();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAQ8DA,QAAA,IAAAA,QAAA,EAAE,CAAC,CAAC,CAAC,CAAC,CAAC,CAAC,EAAE","names":["$splice0"],"ignoreList":[],"sources":["stdlib/builtin-hole-sharing.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_3 = {
  id: "xrfip7ve7z46:11:16",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => n => $splice0().createSignal(n + 10);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAUmBA,QAAA,IAACC,CAAS,IAAKD,QAAA,EAAM,CAACE,YAAY,CAACD,CAAC,GAAG,EAAE,CAAC","names":["$splice0","n","createSignal"],"ignoreList":[],"sources":["stdlib/builtin-hole-sharing.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "module",
};
const $module_4 = {
  id: "xrfip7ve7z46:13:27",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1) => () => {\n    return $splice0() + $splice1();\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAY8B,CAAAA,QAAA,EAAAC,QAAA;IAC5B,OAAOD,QAAA,EAAgC,GAAGC,QAAA,EAAgB;AAC5D,CAAC","names":["$splice0","$splice1"],"ignoreList":[],"sources":["stdlib/builtin-hole-sharing.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "module",
};
const $module_5 = {
  id: "xrfip7ve7z46:14:16",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0().createSignal;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAamBA,QAAA,IAAAA,QAAA,EAAM,CAACC,YAAY","names":["$splice0","createSignal"],"ignoreList":[],"sources":["stdlib/builtin-hole-sharing.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "module",
};
const $module_6 = {
  id: "xrfip7ve7z46:18:46",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAiBiDA,QAAA,IAAAA,QAAA,EAAmB,EAAE","names":["$splice0"],"ignoreList":[],"sources":["stdlib/builtin-hole-sharing.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const Solid = cs.create($module_1, []);
const make = (f) => cs.create($module_2, [f]);
const wrapped = cs.create($module_3, [Solid]);
const builtinHoleSharing = cs.create($module_4, [
  make(cs.create($module_5, [Solid])),
  make(wrapped),
]);
it("builtinHoleSharing", async (t) => {
  await snapshotCase(
    t,
    "builtinHoleSharing",
    cs.create($module_6, [builtinHoleSharing]),
  );
});
