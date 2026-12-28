import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { build } from "@backtickjs/bundler";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "2piv5dvy3u0gw:7:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAMiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["splices/undefined-splice.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "2piv5dvy3u0gw:15:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1) => $splice0().createRoot(() => $splice1());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAcwB,CAAAA,QAAA,EAAAC,QAAA,KAAAD,QAAA,EAAM,CAACE,UAAU,CAAC,MAAMD,QAAA,EAAQ,CAAC","names":["$splice0","$splice1","createRoot"],"ignoreList":[],"sources":["splices/undefined-splice.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
const $module_3 = {
  id: "2piv5dvy3u0gw:22:35",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1) => $splice0().createRoot(() => $splice1());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAqBsC,CAAAA,QAAA,EAAAC,QAAA,KAAAD,QAAA,EAAM,CAACE,UAAU,CAAC,MAAMD,QAAA,EAAK,CAAC","names":["$splice0","$splice1","createRoot"],"ignoreList":[],"sources":["splices/undefined-splice.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
const $module_4 = {
  id: "2piv5dvy3u0gw:29:36",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1) => $splice0().createRoot(() => $splice1());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA4BuC,CAAAA,QAAA,EAAAC,QAAA,KAAAD,QAAA,EAAM,CAACE,UAAU,CAAC,MAAMD,QAAA,EAAK,CAAC","names":["$splice0","$splice1","createRoot"],"ignoreList":[],"sources":["splices/undefined-splice.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
const $module_5 = {
  id: "2piv5dvy3u0gw:38:13",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAqCgBA,QAAA,IAAAA,QAAA,EAAc","names":["$splice0"],"ignoreList":[],"sources":["splices/undefined-splice.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const Solid = cs.create($module_1, []);
// A spliced `undefined` crosses as itself, written `undefined`: alone, as an
// object's member, its key kept, and as an array's element.
describe("a spliced undefined", () => {
  it("arrives as undefined", async () => {
    const nothing = undefined;
    assert.equal(
      await evaluate(cs.create($module_2, [Solid, nothing])),
      undefined,
    );
  });
  it("keeps its key in an object", async () => {
    const data = { missing: undefined, kept: 1 };
    const arrived = await evaluate(cs.create($module_3, [Solid, data]));
    assert.deepEqual(arrived, { missing: undefined, kept: 1 });
    assert.ok("missing" in arrived);
  });
  it("stays undefined in an array", async () => {
    const data = [1, undefined, 3];
    assert.deepEqual(await evaluate(cs.create($module_4, [Solid, data])), [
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
