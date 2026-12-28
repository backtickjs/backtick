import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "382ft2igxves2:6:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createRoot: require("solid-js").createRoot\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAKmB;IACRA,UAAA,EAAAC,OAAA,aAAAD;CAAA","names":["createRoot","require"],"ignoreList":[],"sources":["expressions/destructuring.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "382ft2igxves2:15:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { createRoot } = $prelude0();\n    return createRoot(() => {\n        const [a, , b = 5, ...others] = [1, 2, undefined, 4, 6];\n        const { x, y: { z }, w = 7, ...more } = {\n            x: 1,\n            y: {\n                z: 2\n            },\n            extra: 3\n        };\n        return [a, b, others, x, z, w, more];\n    });\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAcWA,SAAA;;WAAAC,UAAU,CAAC;QACZ,MAAM,CAACC,CAAC,IAAIC,CAAC,GAAG,CAAC,EAAE,GAAGC,MAAM,CAAC,GAAG,CAAC,CAAC,EAAE,CAAC,EAAEC,SAAS,EAAE,CAAC,EAAE,CAAC,CAAC;QACvD,MAAM,EACJC,CAAC,EACDC,CAAC,EAAE,EAAEC,GAAG,EACRC,CAAC,GAAG,CAAC,EACL,GAAGC,MACJ,GAAG;YAAEJ,CAAC,EAAE,CAAC;YAAEC,CAAC,EAAE;gBAAEC,CAAC,EAAE;aAAG;YAAEG,KAAK,EAAE;SAAG;QACnC,OAAO,CAACT,CAAC,EAAEC,CAAC,EAAEC,MAAM,EAAEE,CAAC,EAAEE,CAAC,EAAEC,CAAC,EAAEC,IAAI,CAAC;IACtC,CAAC,CAAC;CAAA","names":["$prelude0","createRoot","a","b","others","undefined","x","y","z","w","more","extra"],"ignoreList":[],"sources":["expressions/destructuring.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_3 = {
  id: "382ft2igxves2:33:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { createRoot } = $prelude0();\n    return createRoot(() => {\n        const sum = (...values) => values.reduce((t, v) => t + v, 0);\n        const scaled = (n, by = 2) => n * by;\n        const named = ({ first, last }) => first + " " + last;\n        const pair = ([left, right]) => left - right;\n        return [sum(1, 2, 3), scaled(4), scaled(4, 3), named({\n                first: "A",\n                last: "B"\n            }), pair([5, 2])];\n    });\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAgCWA,SAAA;;WAAAC,UAAU,CAAC;QACZ,MAAMC,GAAG,GAAGA,CAAC,GAAGC,MAAgB,KAC9BA,MAAM,CAACC,MAAM,CAAC,CAACC,CAAC,EAAEC,CAAC,KAAKD,CAAC,GAAGC,CAAC,EAAE,CAAC,CAAC;QACnC,MAAMC,MAAM,GAAGA,CAACC,CAAS,EAAEC,EAAA,GAAa,CAAC,KAAKD,CAAC,GAAGC,EAAE;QACpD,MAAMC,KAAK,GAAGA,CAAC,EAAEC,KAAK,EAAEC,MAAuC,KAC7DD,KAAK,GAAG,GAAG,GAAGC,IAAI;QACpB,MAAMC,IAAI,GAAGA,CAAC,CAACC,IAAI,EAAEC,KAAK,CAAmB,KAAKD,IAAI,GAAGC,KAAK;QAC9D,OAAO,CACLb,GAAG,CAAC,CAAC,EAAE,CAAC,EAAE,CAAC,CAAC,EACZK,MAAM,CAAC,CAAC,CAAC,EACTA,MAAM,CAAC,CAAC,EAAE,CAAC,CAAC,EACZG,KAAK,CAAC;gBAAEC,KAAK,EAAE,GAAG;gBAAEC,IAAI,EAAE;aAAK,CAAC,EAChCC,IAAI,CAAC,CAAC,CAAC,EAAE,CAAC,CAAC,CAAC,CACb;IACH,CAAC,CAAC;CAAA","names":["$prelude0","createRoot","sum","values","reduce","t","v","scaled","n","by","named","first","last","pair","left","right"],"ignoreList":[],"sources":["expressions/destructuring.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const cs = prelude.cs;
// Destructuring, in a declaration and in parameters, as JavaScript reads it.
describe("destructuring", () => {
  it("arrays and objects, nested, with defaults and rest", async () => {
    assert.deepEqual(await evaluate(cs.create($module_2, [$prelude_1])), [
      1,
      5,
      [4, 6],
      1,
      2,
      7,
      { extra: 3 },
    ]);
  });
  it("parameters: rest, defaults and patterns", async () => {
    assert.deepEqual(await evaluate(cs.create($module_3, [$prelude_1])), [
      6,
      8,
      12,
      "A B",
      3,
    ]);
  });
});
