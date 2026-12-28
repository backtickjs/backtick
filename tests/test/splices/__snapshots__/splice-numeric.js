import assert from "node:assert/strict";
import { it } from "node:test";
import { prelude } from "@backtickjs/core";
import { evaluate } from "../evaluate.ts";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "excc4xorqhwt:7:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createRoot: require("solid-js").createRoot\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAMmB;IACRA,UAAA,EAAAC,OAAA,aAAAD;CAAA","names":["createRoot","require"],"ignoreList":[],"sources":["splices/splice-numeric.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "excc4xorqhwt:12:41",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAW4CA,QAAA,IAAAA,QAAA,EAAI","names":["$splice0"],"ignoreList":[],"sources":["splices/splice-numeric.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_3 = {
  id: "excc4xorqhwt:19:34",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($prelude0, $splice1) => {\n    const { createRoot } = $prelude0();\n    return createRoot(() => $splice1());\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAkBqC,CAAAA,SAAA,EAAAC,QAAA;;WAAAC,UAAU,CAAC,MAAMD,QAAA,EAAQ,CAAC;CAAA","names":["$prelude0","$splice1","createRoot"],"ignoreList":[],"sources":["splices/splice-numeric.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
const $module_4 = {
  id: "excc4xorqhwt:25:34",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($prelude0, $splice1) => {\n    const { createRoot } = $prelude0();\n    return createRoot(() => $splice1());\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAwBqC,CAAAA,SAAA,EAAAC,QAAA;;WAAAC,UAAU,CAAC,MAAMD,QAAA,EAAQ,CAAC;CAAA","names":["$prelude0","$splice1","createRoot"],"ignoreList":[],"sources":["splices/splice-numeric.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
const $module_5 = {
  id: "excc4xorqhwt:30:44",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA6B+CA,QAAA,IAAAA,QAAA,EAAQ","names":["$splice0"],"ignoreList":[],"sources":["splices/splice-numeric.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const cs = prelude.cs;
it("spliceNumeric", async (t) => {
  await snapshotCase(t, "spliceNumeric", cs.create($module_2, [1]));
});
// NaN, the infinities, -0 and bigints arrive as themselves, written as in
// source.
it("non-finite numbers, negative zero and bigints arrive as themselves", async () => {
  const numbers = [NaN, Infinity, -Infinity, -0];
  const arrived = await evaluate(cs.create($module_3, [$prelude_1, numbers]));
  assert.ok(Number.isNaN(arrived[0]));
  assert.equal(arrived[1], Infinity);
  assert.equal(arrived[2], -Infinity);
  assert.ok(Object.is(arrived[3], -0));
  const bigints = [12345678901234567890n, -1n];
  assert.deepEqual(
    await evaluate(cs.create($module_4, [$prelude_1, bigints])),
    bigints,
  );
});
it("nonFiniteNumbers", async (t) => {
  const numbers = [NaN, Infinity, -Infinity, -0, 12345678901234567890n, -1n];
  await snapshotCase(t, "nonFiniteNumbers", cs.create($module_5, [numbers]));
});
