import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "1gksv3yn92cx0:7:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAMiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["objects/indexing.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "1gksv3yn92cx0:13:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0().createRoot(() => [5, 31, 7]["0"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAYwBA,QAAA,IAAAA,QAAA,EAAM,CAACC,UAAU,CAAC,MAAM,CAAC,CAAC,EAAE,EAAE,EAAE,CAAC,CAAC,CAAC,GAAG,CAAC,CAAC","names":["$splice0","createRoot"],"ignoreList":[],"sources":["objects/indexing.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_3 = {
  id: "1gksv3yn92cx0:16:32",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0().createRoot(() => "abc"["0"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAemCA,QAAA,IAAAA,QAAA,EAAM,CAACC,UAAU,CAAC,MAAM,KAAK,CAAC,GAAG,CAAC,CAAC","names":["$splice0","createRoot"],"ignoreList":[],"sources":["objects/indexing.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_4 = {
  id: "1gksv3yn92cx0:19:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0().createRoot(() => ({\n    x: 1\n})[0]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAkBwBA,QAAA,IAAAA,QAAA,EAAM,CAACC,UAAU,CAAC,MAAM,CAAC;IAAEC,CAAC,EAAE;CAAG,EAAE,CAAC,CAAC,CAAC","names":["$splice0","createRoot","x"],"ignoreList":[],"sources":["objects/indexing.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_5 = {
  id: "1gksv3yn92cx0:24:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0().createRoot(() => 7[0]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAuBWA,QAAA,IAAAA,QAAA,EAAM,CAACC,UAAU,CAAC,MAAO,CAAyB,CAAC,CAAC,CAAC,CAAC","names":["$splice0","createRoot"],"ignoreList":[],"sources":["objects/indexing.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_6 = {
  id: "1gksv3yn92cx0:33:6",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => [5, 31, 7][9];\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAgCS,OAAC,CAAC,EAAE,EAAE,EAAE,CAAC,CAAC,CAAC,CAAC,CAAC","names":[],"ignoreList":[],"sources":["objects/indexing.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "function",
};
const $module_7 = {
  id: "1gksv3yn92cx0:34:6",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => [5, 31, 7][1.5];\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAiCS,OAAC,CAAC,EAAE,EAAE,EAAE,CAAC,CAAC,CAAC,GAAG,CAAC","names":[],"ignoreList":[],"sources":["objects/indexing.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "function",
};
const $module_8 = {
  id: "1gksv3yn92cx0:35:6",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => [5, 31, 7][-1];\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAkCS,OAAC,CAAC,EAAE,EAAE,EAAE,CAAC,CAAC,CAAC,CAAC,CAAC,CAAC","names":[],"ignoreList":[],"sources":["objects/indexing.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "function",
};
const $module_9 = {
  id: "1gksv3yn92cx0:36:6",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    x: 1\n})["y"];\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAmCS,MAAC,CAAC;IAAEA,CAAC,EAAE;CAAG,EAAgC,GAAG,CAAC","names":["x"],"ignoreList":[],"sources":["objects/indexing.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "function",
};
const $module_10 = {
  id: "1gksv3yn92cx0:37:6",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => "abc"[9];\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAoCS,WAAK,CAAC,CAAC,CAAC","names":[],"ignoreList":[],"sources":["objects/indexing.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "function",
};
const $module_11 = {
  id: "1gksv3yn92cx0:41:23",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1) => $splice0().createRoot(() => $splice1());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAwC0B,CAAAA,QAAA,EAAAC,QAAA,KAAAD,QAAA,EAAM,CAACE,UAAU,CAAC,MAAMD,QAAA,EAAM,CAAC","names":["$splice0","$splice1","createRoot"],"ignoreList":[],"sources":["objects/indexing.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
const Solid = cs.create($module_1, []);
// What `a[k]` does with a key of another type: what JavaScript does.
describe("a read by key", () => {
  it("reads a key of another type as JavaScript does", async () => {
    assert.equal(await evaluate(cs.create($module_2, [Solid])), 5);
    assert.equal(await evaluate(cs.create($module_3, [Solid])), "a");
    assert.equal(
      // @ts-expect-error: an object's type names its keys
      await evaluate(cs.create($module_4, [Solid])),
      undefined,
    );
    assert.equal(await evaluate(cs.create($module_5, [Solid])), undefined);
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
        await evaluate(cs.create($module_11, [Solid, value])),
        undefined,
      );
    }
  });
});
