import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import { build } from "@backtickjs/bundler";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "5bg2rpamme90:7:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createRoot: require("solid-js").createRoot\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAMmB;IACRA,UAAA,EAAAC,OAAA,aAAAD;CAAA","names":["createRoot","require"],"ignoreList":[],"sources":["splices/undefined-splice.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "5bg2rpamme90:16:32",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($prelude0, $splice1) => {\n    const { createRoot } = $prelude0();\n    return createRoot(() => $splice1());\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAemC,CAAAA,SAAA,EAAAC,QAAA;;WAAAC,UAAU,CAAC,MAAMD,QAAA,EAAQ,CAAC;CAAA","names":["$prelude0","$splice1","createRoot"],"ignoreList":[],"sources":["splices/undefined-splice.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
const $module_3 = {
  id: "5bg2rpamme90:21:35",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($prelude0, $splice1) => {\n    const { createRoot } = $prelude0();\n    return createRoot(() => $splice1());\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAoBsC,CAAAA,SAAA,EAAAC,QAAA;;WAAAC,UAAU,CAAC,MAAMD,QAAA,EAAK,CAAC;CAAA","names":["$prelude0","$splice1","createRoot"],"ignoreList":[],"sources":["splices/undefined-splice.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
const $module_4 = {
  id: "5bg2rpamme90:28:36",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($prelude0, $splice1) => {\n    const { createRoot } = $prelude0();\n    return createRoot(() => $splice1());\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA2BuC,CAAAA,SAAA,EAAAC,QAAA;;WAAAC,UAAU,CAAC,MAAMD,QAAA,EAAK,CAAC;CAAA","names":["$prelude0","$splice1","createRoot"],"ignoreList":[],"sources":["splices/undefined-splice.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
const $module_5 = {
  id: "5bg2rpamme90:37:13",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAoCgBA,QAAA,IAAAA,QAAA,EAAc","names":["$splice0"],"ignoreList":[],"sources":["splices/undefined-splice.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const cs = prelude.cs;
// A spliced `undefined` crosses as itself, written `undefined`: alone, as an
// object's member, its key kept, and as an array's element.
describe("a spliced undefined", () => {
  it("arrives as undefined", async () => {
    const nothing = undefined;
    assert.equal(
      await evaluate(cs.create($module_2, [$prelude_1, nothing])),
      undefined,
    );
  });
  it("keeps its key in an object", async () => {
    const data = { missing: undefined, kept: 1 };
    const arrived = await evaluate(cs.create($module_3, [$prelude_1, data]));
    assert.deepEqual(arrived, { missing: undefined, kept: 1 });
    assert.ok("missing" in arrived);
  });
  it("stays undefined in an array", async () => {
    const data = [1, undefined, 3];
    assert.deepEqual(await evaluate(cs.create($module_4, [$prelude_1, data])), [
      1,
      undefined,
      3,
    ]);
  });
  it("is written as `undefined`", async () => {
    const { code } = await build({
      input: cs.create($module_5, [[undefined]]),
      modules: {},
    });
    assert.match(code, /\[undefined\]/);
  });
});
