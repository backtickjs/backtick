import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "3ocxki16lxyv6:6:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAKiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["bindings/renamed-positions.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "3ocxki16lxyv6:15:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0().createRoot(() => {\n    const x = 1;\n    const both = {\n        x,\n        Math\n    };\n    return [both.x, both.Math.max(2, 3)];\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAcWA,QAAA,IAAAA,QAAA,EAAM,CAACC,UAAU,CAAC;IACnB,MAAMC,CAAC,GAAG,CAAC;IACX,MAAMC,IAAI,GAAG;QAAED,CAAC;QAAEE;KAAM;IACxB,OAAO,CAACD,IAAI,CAACD,CAAC,EAAEC,IAAI,CAACC,IAAI,CAACC,GAAG,CAAC,CAAC,EAAE,CAAC,CAAC,CAAC;AACtC,CAAC,CAAC","names":["$splice0","createRoot","x","both","Math","max"],"ignoreList":[],"sources":["bindings/renamed-positions.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_3 = {
  id: "3ocxki16lxyv6:28:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0().createRoot(() => {\n    const start = {\n        n: 1\n    };\n    const copy = {\n        n: start.n + 1\n    };\n    class Base {\n        twice() {\n            return copy.n * 2;\n        }\n    }\n    class Child extends Base {\n    }\n    return [copy.n, new Child().twice()];\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA2BWA,QAAA,IAAAA,QAAA,EAAM,CAACC,UAAU,CAAC;IACnB,MAAMC,KAAK,GAAG;QAAEC,CAAC,EAAE;KAAG;IACtB,MAAMC,IAAI,GAAiB;QAAED,CAAC,EAAED,KAAK,CAACC,CAAC,GAAG;KAAG;IAC7C,MAAME,IAAI;QACRC,KAAKA;YACH,OAAOF,IAAI,CAACD,CAAC,GAAG,CAAC;QACnB;;IAEF,MAAMI,KAAM,SAAQF,IAAI;KAAA;IACxB,OAAO,CAACD,IAAI,CAACD,CAAC,EAAE,IAAII,KAAK,EAAE,CAACD,KAAK,EAAE,CAAC;AACtC,CAAC,CAAC","names":["$splice0","createRoot","start","n","copy","Base","twice","Child"],"ignoreList":[],"sources":["bindings/renamed-positions.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_4 = {
  id: "3ocxki16lxyv6:47:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0().createRoot(() => {\n    const game = {\n        imps: [{\n                x: 1\n            }]\n    };\n    const first = game.imps[0];\n    return first.x;\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA8CWA,QAAA,IAAAA,QAAA,EAAM,CAACC,UAAU,CAAC;IACnB,MAAMC,IAAI,GAAG;QAAEC,IAAI,EAAE,CAAC;gBAAEC,CAAC,EAAE;aAAG;KAAG;IACjC,MAAMC,KAAK,GAA+BH,IAAI,CAACC,IAAI,CAAC,CAAC,CAAC;IACtD,OAAOE,KAAK,CAACD,CAAC;AAChB,CAAC,CAAC","names":["$splice0","createRoot","game","imps","x","first"],"ignoreList":[],"sources":["bindings/renamed-positions.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const Solid = cs.create($module_1, []);
// A script's own names and the client's globals, read where the checker sees
// them written another way: a shorthand, a type's `typeof`, a class's
// `extends`.
describe("a script's names, wherever they stand", () => {
  it("as a shorthand, its own and a global's", async () => {
    assert.deepEqual(await evaluate(cs.create($module_2, [Solid])), [1, 3]);
  });
  it("in a type's `typeof`, and a class's `extends`", async () => {
    assert.deepEqual(await evaluate(cs.create($module_3, [Solid])), [2, 4]);
  });
  it("in a `typeof` nested in a type", async () => {
    assert.equal(await evaluate(cs.create($module_4, [Solid])), 1);
  });
});
