import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "3s9j0n9kjv3m6:6:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createRoot: require("solid-js").createRoot\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAKmB;IACRA,UAAA,EAAAC,OAAA,aAAAD;CAAA","names":["createRoot","require"],"ignoreList":[],"sources":["bindings/renamed-positions.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "3s9j0n9kjv3m6:17:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { createRoot } = $prelude0();\n    return createRoot(() => {\n        const x = 1;\n        const both = {\n            x,\n            Math\n        };\n        return [both.x, both.Math.max(2, 3)];\n    });\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAgBWA,SAAA;;WAAAC,UAAU,CAAC;QACZ,MAAMC,CAAC,GAAG,CAAC;QACX,MAAMC,IAAI,GAAG;YAAED,CAAC;YAAEE;SAAM;QACxB,OAAO,CAACD,IAAI,CAACD,CAAC,EAAEC,IAAI,CAACC,IAAI,CAACC,GAAG,CAAC,CAAC,EAAE,CAAC,CAAC,CAAC;IACtC,CAAC,CAAC;CAAA","names":["$prelude0","createRoot","x","both","Math","max"],"ignoreList":[],"sources":["bindings/renamed-positions.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_3 = {
  id: "3s9j0n9kjv3m6:30:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { createRoot } = $prelude0();\n    return createRoot(() => {\n        const start = {\n            n: 1\n        };\n        const copy = {\n            n: start.n + 1\n        };\n        class Base {\n            twice() {\n                return copy.n * 2;\n            }\n        }\n        class Child extends Base {\n        }\n        return [copy.n, new Child().twice()];\n    });\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA6BWA,SAAA;;WAAAC,UAAU,CAAC;QACZ,MAAMC,KAAK,GAAG;YAAEC,CAAC,EAAE;SAAG;QACtB,MAAMC,IAAI,GAAiB;YAAED,CAAC,EAAED,KAAK,CAACC,CAAC,GAAG;SAAG;QAC7C,MAAME,IAAI;YACRC,KAAKA;gBACH,OAAOF,IAAI,CAACD,CAAC,GAAG,CAAC;YACnB;;QAEF,MAAMI,KAAM,SAAQF,IAAI;SAAA;QACxB,OAAO,CAACD,IAAI,CAACD,CAAC,EAAE,IAAII,KAAK,EAAE,CAACD,KAAK,EAAE,CAAC;IACtC,CAAC,CAAC;CAAA","names":["$prelude0","createRoot","start","n","copy","Base","twice","Child"],"ignoreList":[],"sources":["bindings/renamed-positions.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_4 = {
  id: "3s9j0n9kjv3m6:49:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { createRoot } = $prelude0();\n    return createRoot(() => {\n        const game = {\n            imps: [{\n                    x: 1\n                }]\n        };\n        const first = game.imps[0];\n        return first.x;\n    });\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAgDWA,SAAA;;WAAAC,UAAU,CAAC;QACZ,MAAMC,IAAI,GAAG;YAAEC,IAAI,EAAE,CAAC;oBAAEC,CAAC,EAAE;iBAAG;SAAG;QACjC,MAAMC,KAAK,GAA+BH,IAAI,CAACC,IAAI,CAAC,CAAC,CAAC;QACtD,OAAOE,KAAK,CAACD,CAAC;IAChB,CAAC,CAAC;CAAA","names":["$prelude0","createRoot","game","imps","x","first"],"ignoreList":[],"sources":["bindings/renamed-positions.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const cs = prelude.cs;
// A script's own names and the client's globals, read where the checker sees
// them written another way: a shorthand, a type's `typeof`, a class's
// `extends`.
describe("a script's names, wherever they stand", () => {
  it("as a shorthand, its own and a global's", async () => {
    assert.deepEqual(
      await evaluate(cs.create($module_2, [$prelude_1])),
      [1, 3],
    );
  });
  it("in a type's `typeof`, and a class's `extends`", async () => {
    assert.deepEqual(
      await evaluate(cs.create($module_3, [$prelude_1])),
      [2, 4],
    );
  });
  it("in a `typeof` nested in a type", async () => {
    assert.equal(await evaluate(cs.create($module_4, [$prelude_1])), 1);
  });
});
