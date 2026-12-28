import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "3etcb61n33ywm:6:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAKiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["expressions/null-undefined-equality.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "3etcb61n33ywm:12:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0().createRoot(() => null === null);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAWwBA,QAAA,IAAAA,QAAA,EAAM,CAACC,UAAU,CAAC,MAAM,IAAI,KAAK,IAAI,CAAC","names":["$splice0","createRoot"],"ignoreList":[],"sources":["expressions/null-undefined-equality.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_3 = {
  id: "3etcb61n33ywm:16:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0().createRoot(() => undefined === undefined);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAewBA,QAAA,IAAAA,QAAA,EAAM,CAACC,UAAU,CAAC,MAAMC,SAAS,KAAKA,SAAS,CAAC","names":["$splice0","createRoot","undefined"],"ignoreList":[],"sources":["expressions/null-undefined-equality.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_4 = {
  id: "3etcb61n33ywm:23:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0().createRoot(() => null !== undefined);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAsBwBA,QAAA,IAAAA,QAAA,EAAM,CAACC,UAAU,CAAC,MAAM,IAAI,KAAKC,SAAS,CAAC","names":["$splice0","createRoot","undefined"],"ignoreList":[],"sources":["expressions/null-undefined-equality.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_5 = {
  id: "3etcb61n33ywm:27:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0().createRoot(() => null === undefined);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA0BwBA,QAAA,IAAAA,QAAA,EAAM,CAACC,UAAU,CAAC,MAAM,IAAI,KAAKC,SAAS,CAAC","names":["$splice0","createRoot","undefined"],"ignoreList":[],"sources":["expressions/null-undefined-equality.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_6 = {
  id: "3etcb61n33ywm:38:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1, $splice2, $splice3, $splice4) => $splice0().createRoot(() => {\n    const names = ["a"];\n    return [$splice1() === undefined, $splice2() !== null, $splice3() === null, $splice4() !== undefined, names[1] === undefined, names[1] !== null];\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAqCwB,CAAAA,QAAA,EAAAC,QAAA,EAAAC,QAAA,EAAAC,QAAA,EAAAC,QAAA,KAAAJ,QAAA,EAAM,CAACK,UAAU,CAAC;IAClC,MAAMC,KAAK,GAAG,CAAC,GAAG,CAAC;IACnB,OAAO,CACLL,QAAA,EAAQ,KAAKM,SAAS,EACtBL,QAAA,EAAQ,KAAK,IAAI,EACjBC,QAAA,EAAM,KAAK,IAAI,EACfC,QAAA,EAAM,KAAKG,SAAS,EACpBD,KAAK,CAAC,CAAC,CAAC,KAAKC,SAAS,EACtBD,KAAK,CAAC,CAAC,CAAC,KAAK,IAAI,CAClB;AACH,CAAC,CAAC","names":["$splice0","$splice1","$splice2","$splice3","$splice4","createRoot","names","undefined"],"ignoreList":[],"sources":["expressions/null-undefined-equality.test.tsx"]}',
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
const Solid = cs.create($module_1, []);
// `null` and `undefined` are two values, each equal only to itself.
describe("null and undefined", () => {
  it("are each equal to themselves", async () => {
    assert.equal(await evaluate(cs.create($module_2, [Solid])), true);
    assert.equal(await evaluate(cs.create($module_3, [Solid])), true);
  });
  it("are not equal to each other", async () => {
    assert.equal(await evaluate(cs.create($module_4, [Solid])), true);
    assert.equal(await evaluate(cs.create($module_5, [Solid])), false);
  });
  // The same holds wherever the value came from: a splice, or a read past
  // the end of an array.
  it("compare the same when they arrive another way", async () => {
    const nothing = undefined;
    const empty = null;
    assert.deepEqual(
      await evaluate(
        cs.create($module_6, [Solid, nothing, nothing, empty, empty]),
      ),
      [true, true, true, true, true, true],
    );
  });
});
