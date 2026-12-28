import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "26etxfakd9632:7:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    n: 1\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAMiB,OAAC;IAAEA,CAAC,EAAE;CAAG,CAAC","names":["n"],"ignoreList":[],"sources":["once/nested.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "module",
};
const $module_2 = {
  id: "26etxfakd9632:8:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1, $splice2) => ({\n    inner: $splice0(),\n    same: $splice1() === $splice2()\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAOiB,CAAAA,QAAA,EAAAC,QAAA,EAAAC,QAAA,MAAC;IAAEC,KAAK,EAAEH,QAAA,EAAM;IAAEI,IAAI,EAAEH,QAAA,EAAM,KAAKC,QAAA;CAAQ,CAAC","names":["$splice0","$splice1","$splice2","inner","same"],"ignoreList":[],"sources":["once/nested.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "module",
};
const $module_3 = {
  id: "26etxfakd9632:14:4",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1, $splice2) => ({\n    outer: $splice0(),\n    shared: $splice1().inner === $splice2()\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAaO,CAAAA,QAAA,EAAAC,QAAA,EAAAC,QAAA,MAAC;IAAEC,KAAK,EAAEH,QAAA,EAAM;IAAEI,MAAM,EAAEH,QAAA,EAAM,CAACI,KAAK,KAAKH,QAAA;CAAQ,CAAC","names":["$splice0","$splice1","$splice2","outer","shared","inner"],"ignoreList":[],"sources":["once/nested.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
const $module_4 = {
  id: "26etxfakd9632:19:34",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => "root";\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAkBqC,YAAM","names":[],"ignoreList":[],"sources":["once/nested.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "function",
};
const $module_5 = {
  id: "26etxfakd9632:22:15",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => n => n * 2;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAqBkB,MAACA,CAAS,IAAKA,CAAC,GAAG,CAAC","names":["n"],"ignoreList":[],"sources":["once/nested.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "module",
};
const $module_6 = {
  id: "26etxfakd9632:25:38",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()(21);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAwByCA,QAAA,IAAAA,QAAA,EAAO,CAAC,EAAE,CAAC","names":["$splice0"],"ignoreList":[],"sources":["once/nested.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
// A script splicing another is made after it, as every constant is made after
// what it reads; one at the root is the root; a function is one value too.
const inner = cs.create($module_1, []);
const outer = cs.create($module_2, [inner, inner, inner]);
it("nested", async (t) => {
  await snapshotCase(t, "nested", cs.create($module_3, [outer, outer, inner]));
});
it("atRoot", async (t) => {
  await snapshotCase(t, "atRoot", cs.create($module_4, []));
});
const double = cs.create($module_5, []);
it("ofFunction", async (t) => {
  await snapshotCase(t, "ofFunction", cs.create($module_6, [double]));
});
