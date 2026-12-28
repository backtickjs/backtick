import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "4ru8ezpyy70e:7:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createRoot: require("solid-js").createRoot\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAMmB;IACRA,UAAA,EAAAC,OAAA,aAAAD;CAAA","names":["createRoot","require"],"ignoreList":[],"sources":["objects/indexing.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "4ru8ezpyy70e:14:32",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { createRoot } = $prelude0();\n    return createRoot(() => [5, 31, 7]["0"]);\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAamCA,SAAA;;WAAAC,UAAU,CAAC,MAAM,CAAC,CAAC,EAAE,EAAE,EAAE,CAAC,CAAC,CAAC,GAAG,CAAC,CAAC;CAAA","names":["$prelude0","createRoot"],"ignoreList":[],"sources":["objects/indexing.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_3 = {
  id: "4ru8ezpyy70e:15:32",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { createRoot } = $prelude0();\n    return createRoot(() => "abc"["0"]);\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAcmCA,SAAA;;WAAAC,UAAU,CAAC,MAAM,KAAK,CAAC,GAAG,CAAC,CAAC;CAAA","names":["$prelude0","createRoot"],"ignoreList":[],"sources":["objects/indexing.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_4 = {
  id: "4ru8ezpyy70e:18:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { createRoot } = $prelude0();\n    return createRoot(() => ({\n        x: 1\n    })[0]);\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAiBwBA,SAAA;;WAAAC,UAAU,CAAC,MAAM,CAAC;QAAEC,CAAC,EAAE;KAAG,EAAE,CAAC,CAAC,CAAC;CAAA","names":["$prelude0","createRoot","x"],"ignoreList":[],"sources":["objects/indexing.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_5 = {
  id: "4ru8ezpyy70e:22:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { createRoot } = $prelude0();\n    return createRoot(() => 7[0]);\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAqBwBA,SAAA;;WAAAC,UAAU,CAAC,MAAO,CAAyB,CAAC,CAAC,CAAC,CAAC;CAAA","names":["$prelude0","createRoot"],"ignoreList":[],"sources":["objects/indexing.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_6 = {
  id: "4ru8ezpyy70e:30:6",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => [5, 31, 7][9];\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA6BS,OAAC,CAAC,EAAE,EAAE,EAAE,CAAC,CAAC,CAAC,CAAC,CAAC","names":[],"ignoreList":[],"sources":["objects/indexing.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "function",
};
const $module_7 = {
  id: "4ru8ezpyy70e:31:6",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => [5, 31, 7][1.5];\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA8BS,OAAC,CAAC,EAAE,EAAE,EAAE,CAAC,CAAC,CAAC,GAAG,CAAC","names":[],"ignoreList":[],"sources":["objects/indexing.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "function",
};
const $module_8 = {
  id: "4ru8ezpyy70e:32:6",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => [5, 31, 7][-1];\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA+BS,OAAC,CAAC,EAAE,EAAE,EAAE,CAAC,CAAC,CAAC,CAAC,CAAC,CAAC","names":[],"ignoreList":[],"sources":["objects/indexing.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "function",
};
const $module_9 = {
  id: "4ru8ezpyy70e:33:6",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    x: 1\n})["y"];\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAgCS,MAAC,CAAC;IAAEA,CAAC,EAAE;CAAG,EAAgC,GAAG,CAAC","names":["x"],"ignoreList":[],"sources":["objects/indexing.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "function",
};
const $module_10 = {
  id: "4ru8ezpyy70e:34:6",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => "abc"[9];\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAiCS,WAAK,CAAC,CAAC,CAAC","names":[],"ignoreList":[],"sources":["objects/indexing.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "function",
};
const $module_11 = {
  id: "4ru8ezpyy70e:37:34",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($prelude0, $splice1) => {\n    const { createRoot } = $prelude0();\n    return createRoot(() => $splice1());\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAoCqC,CAAAA,SAAA,EAAAC,QAAA;;WAAAC,UAAU,CAAC,MAAMD,QAAA,EAAM,CAAC;CAAA","names":["$prelude0","$splice1","createRoot"],"ignoreList":[],"sources":["objects/indexing.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
const cs = prelude.cs;
// What `a[k]` does with a key of another type: what JavaScript does.
describe("a read by key", () => {
  it("reads a key of another type as JavaScript does", async () => {
    assert.equal(await evaluate(cs.create($module_2, [$prelude_1])), 5);
    assert.equal(await evaluate(cs.create($module_3, [$prelude_1])), "a");
    assert.equal(
      // @ts-expect-error: an object's type names its keys
      await evaluate(cs.create($module_4, [$prelude_1])),
      undefined,
    );
    assert.equal(await evaluate(cs.create($module_5, [$prelude_1])), undefined);
  });
  // A well-typed key that finds nothing is absent, not an error.
  it("answers `undefined` for a well-typed key that finds nothing", async () => {
    const reads = [
      cs.create($module_6, []),
      cs.create($module_7, []),
      cs.create($module_8, []),
      cs.create($module_9, []),
      cs.create($module_10, []),
    ];
    for (const value of reads) {
      assert.equal(
        await evaluate(cs.create($module_11, [$prelude_1, value])),
        undefined,
      );
    }
  });
});
