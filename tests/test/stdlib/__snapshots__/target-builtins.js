import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "35dhckz2e4ufw:6:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createRoot: require("solid-js").createRoot,\n    greet: require("app").greet,\n    storage: require("app").storage\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAKmB;IACRA,UAAA,EAAAC,OAAA,aAAAD,UAAA;IACAE,KAAA,EAAAD,OAAA,QAAAC,KAAA;IAAOC,OAAA,EAAAF,OAAA,QAAAE;CAAA","names":["createRoot","require","greet","storage"],"ignoreList":[],"sources":["stdlib/target-builtins.test.tsx"]}',
  params: [],
  dependencies: ["solid-js", "app"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "35dhckz2e4ufw:18:32",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { createRoot, greet } = $prelude0();\n    return createRoot(() => greet());\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAiBmCA,SAAA;;WAAAC,UAAU,CAAC,MAAMC,KAAK,EAAE,CAAC;CAAA","names":["$prelude0","createRoot","greet"],"ignoreList":[],"sources":["stdlib/target-builtins.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_3 = {
  id: "35dhckz2e4ufw:25:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { createRoot, storage } = $prelude0();\n    return createRoot(() => storage.get("greeting"));\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAwBwBA,SAAA;;WAAAC,UAAU,CAAC,MAAMC,OAAO,CAACC,GAAG,CAAC,UAAU,CAAC,CAAC;CAAA","names":["$prelude0","createRoot","storage","get"],"ignoreList":[],"sources":["stdlib/target-builtins.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const cs = prelude.cs;
// What a client provides beside Solid: a module an app adds, and the names it
// exports, imported the way Solid's own are. `app` is an entry of the import
// map the tests resolve with (`tsxHooks.ts`), as it would be of a page's.
describe("a module an app provides", () => {
  // Reached by a script requiring that specifier.
  it("is what that specifier resolves to", async () => {
    assert.equal(await evaluate(cs.create($module_2, [$prelude_1])), "hello");
  });
  it("holds what the module exports, whatever kind of value that is", async () => {
    // Grouping is done by the value a name holds rather than by a dot in the
    // name: `storage.get(…)` is a member read on a plain object.
    assert.equal(await evaluate(cs.create($module_3, [$prelude_1])), "hei");
  });
});
