import { it } from "node:test";
import { prelude } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "2k7nur2b8m0n:7:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createSignal: require("solid-js").createSignal\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAMmB;IACRA,YAAA,EAAAC,OAAA,aAAAD;CAAA","names":["createSignal","require"],"ignoreList":[],"sources":["stdlib/builtin-hole-sharing.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "2k7nur2b8m0n:11:59",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()(1)[0]();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAU8DA,QAAA,IAAAA,QAAA,EAAE,CAAC,CAAC,CAAC,CAAC,CAAC,CAAC,EAAE","names":["$splice0"],"ignoreList":[],"sources":["stdlib/builtin-hole-sharing.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_3 = {
  id: "2k7nur2b8m0n:13:16",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { createSignal } = $prelude0();\n    return n => createSignal(n + 10);\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAYmBA,SAAA;;WAACC,CAAS,IAAKC,YAAY,CAACD,CAAC,GAAG,EAAE,CAAC;CAAA","names":["$prelude0","n","createSignal"],"ignoreList":[],"sources":["stdlib/builtin-hole-sharing.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "module",
};
const $module_4 = {
  id: "2k7nur2b8m0n:15:27",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1) => () => {\n    return $splice0() + $splice1();\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAc8B,CAAAA,QAAA,EAAAC,QAAA;IAC5B,OAAOD,QAAA,EAAyB,GAAGC,QAAA,EAAgB;AACrD,CAAC","names":["$splice0","$splice1"],"ignoreList":[],"sources":["stdlib/builtin-hole-sharing.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "module",
};
const $module_5 = {
  id: "2k7nur2b8m0n:16:16",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { createSignal } = $prelude0();\n    return createSignal;\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAemBA,SAAA;;WAAAC,YAAY;CAAA","names":["$prelude0","createSignal"],"ignoreList":[],"sources":["stdlib/builtin-hole-sharing.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "module",
};
const $module_6 = {
  id: "2k7nur2b8m0n:20:46",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAmBiDA,QAAA,IAAAA,QAAA,EAAmB,EAAE","names":["$splice0"],"ignoreList":[],"sources":["stdlib/builtin-hole-sharing.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const cs = prelude.cs;
const make = (f) => cs.create($module_2, [f]);
const wrapped = cs.create($module_3, [$prelude_1]);
const builtinHoleSharing = cs.create($module_4, [
  make(cs.create($module_5, [$prelude_1])),
  make(wrapped),
]);
it("builtinHoleSharing", async (t) => {
  await snapshotCase(
    t,
    "builtinHoleSharing",
    cs.create($module_6, [builtinHoleSharing]),
  );
});
