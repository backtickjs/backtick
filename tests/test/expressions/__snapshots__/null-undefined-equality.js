import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "1drgcu0e2h2fy:6:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createRoot: require("solid-js").createRoot\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAKmB;IACRA,UAAA,EAAAC,OAAA,aAAAD;CAAA","names":["createRoot","require"],"ignoreList":[],"sources":["expressions/null-undefined-equality.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "1drgcu0e2h2fy:13:32",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { createRoot } = $prelude0();\n    return createRoot(() => null === null);\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAYmCA,SAAA;;WAAAC,UAAU,CAAC,MAAM,IAAI,KAAK,IAAI,CAAC;CAAA","names":["$prelude0","createRoot"],"ignoreList":[],"sources":["expressions/null-undefined-equality.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_3 = {
  id: "1drgcu0e2h2fy:15:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { createRoot } = $prelude0();\n    return createRoot(() => undefined === undefined);\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAcwBA,SAAA;;WAAAC,UAAU,CAAC,MAAMC,SAAS,KAAKA,SAAS,CAAC;CAAA","names":["$prelude0","createRoot","undefined"],"ignoreList":[],"sources":["expressions/null-undefined-equality.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_4 = {
  id: "1drgcu0e2h2fy:22:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { createRoot } = $prelude0();\n    return createRoot(() => null !== undefined);\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAqBwBA,SAAA;;WAAAC,UAAU,CAAC,MAAM,IAAI,KAAKC,SAAS,CAAC;CAAA","names":["$prelude0","createRoot","undefined"],"ignoreList":[],"sources":["expressions/null-undefined-equality.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_5 = {
  id: "1drgcu0e2h2fy:26:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { createRoot } = $prelude0();\n    return createRoot(() => null === undefined);\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAyBwBA,SAAA;;WAAAC,UAAU,CAAC,MAAM,IAAI,KAAKC,SAAS,CAAC;CAAA","names":["$prelude0","createRoot","undefined"],"ignoreList":[],"sources":["expressions/null-undefined-equality.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_6 = {
  id: "1drgcu0e2h2fy:37:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($prelude0, $splice1, $splice2, $splice3, $splice4) => {\n    const { createRoot } = $prelude0();\n    return createRoot(() => {\n        const names = ["a"];\n        return [$splice1() === undefined, $splice2() !== null, $splice3() === null, $splice4() !== undefined, names[1] === undefined, names[1] !== null];\n    });\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAoCwB,CAAAA,SAAA,EAAAC,QAAA,EAAAC,QAAA,EAAAC,QAAA,EAAAC,QAAA;;WAAAC,UAAU,CAAC;QAC3B,MAAMC,KAAK,GAAG,CAAC,GAAG,CAAC;QACnB,OAAO,CACLL,QAAA,EAAQ,KAAKM,SAAS,EACtBL,QAAA,EAAQ,KAAK,IAAI,EACjBC,QAAA,EAAM,KAAK,IAAI,EACfC,QAAA,EAAM,KAAKG,SAAS,EACpBD,KAAK,CAAC,CAAC,CAAC,KAAKC,SAAS,EACtBD,KAAK,CAAC,CAAC,CAAC,KAAK,IAAI,CAClB;IACH,CAAC,CAAC;CAAA","names":["$prelude0","$splice1","$splice2","$splice3","$splice4","createRoot","names","undefined"],"ignoreList":[],"sources":["expressions/null-undefined-equality.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
const cs = prelude.cs;
// `null` and `undefined` are two values, each equal only to itself.
describe("null and undefined", () => {
  it("are each equal to themselves", async () => {
    assert.equal(await evaluate(cs.create($module_2, [$prelude_1])), true);
    assert.equal(await evaluate(cs.create($module_3, [$prelude_1])), true);
  });
  it("are not equal to each other", async () => {
    assert.equal(await evaluate(cs.create($module_4, [$prelude_1])), true);
    assert.equal(await evaluate(cs.create($module_5, [$prelude_1])), false);
  });
  // The same holds wherever the value came from: a splice, or a read past
  // the end of an array.
  it("compare the same when they arrive another way", async () => {
    const nothing = undefined;
    const empty = null;
    assert.deepEqual(
      await evaluate(
        cs.create($module_6, [$prelude_1, nothing, nothing, empty, empty]),
      ),
      [true, true, true, true, true, true],
    );
  });
});
