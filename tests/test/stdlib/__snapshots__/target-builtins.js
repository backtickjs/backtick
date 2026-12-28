import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "2nplsypwwdx9:6:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAKiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["stdlib/target-builtins.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "2nplsypwwdx9:11:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("app").greet;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAUiB,MAAAA,OAAO,CAAC,KAAK,CAAC,CAACC,KAAK","names":["require","greet"],"ignoreList":[],"sources":["stdlib/target-builtins.test.tsx"]}',
  params: [],
  dependencies: ["app"],
  scope: "module",
};
const $module_3 = {
  id: "2nplsypwwdx9:12:16",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("app").storage;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAWmB,MAAAA,OAAO,CAAC,KAAK,CAAC,CAACC,OAAO","names":["require","storage"],"ignoreList":[],"sources":["stdlib/target-builtins.test.tsx"]}',
  params: [],
  dependencies: ["app"],
  scope: "module",
};
const $module_4 = {
  id: "2nplsypwwdx9:18:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1) => $splice0().createRoot(() => $splice1()());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAiBwB,CAAAA,QAAA,EAAAC,QAAA,KAAAD,QAAA,EAAM,CAACE,UAAU,CAAC,MAAMD,QAAA,EAAM,EAAE,CAAC","names":["$splice0","$splice1","createRoot"],"ignoreList":[],"sources":["stdlib/target-builtins.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
const $module_5 = {
  id: "2nplsypwwdx9:27:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1) => $splice0().createRoot(() => $splice1().get("greeting"));\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA0BwB,CAAAA,QAAA,EAAAC,QAAA,KAAAD,QAAA,EAAM,CAACE,UAAU,CAAC,MAAMD,QAAA,EAAQ,CAACE,GAAG,CAAC,UAAU,CAAC,CAAC","names":["$splice0","$splice1","createRoot","get"],"ignoreList":[],"sources":["stdlib/target-builtins.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
const Solid = cs.create($module_1, []);
// What a client provides beside Solid: a module an app adds, and the names it
// exports, required the way Solid's own are. `app` is an entry of the import
// map the tests resolve with (`tsxHooks.ts`), as it would be of a page's.
const greet = cs.create($module_2, []);
const storage = cs.create($module_3, []);
describe("a module an app provides", () => {
  // Reached by a script requiring that specifier.
  it("is what that specifier resolves to", async () => {
    assert.equal(await evaluate(cs.create($module_4, [Solid, greet])), "hello");
  });
  it("holds what the module exports, whatever kind of value that is", async () => {
    // Grouping is done by the value a name holds rather than by a dot in the
    // name: `$storage.get(…)` is a member read on a plain object.
    assert.equal(await evaluate(cs.create($module_5, [Solid, storage])), "hei");
  });
});
