import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "2p8ywby9n9kls:6:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createRoot: require("solid-js").createRoot\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAKmB;IACRA,UAAA,EAAAC,OAAA,aAAAD;CAAA","names":["createRoot","require"],"ignoreList":[],"sources":["objects/literal-forms.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "2p8ywby9n9kls:16:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { createRoot } = $prelude0();\n    return createRoot(() => {\n        const a = 1;\n        const key = "dyn";\n        const counter = {\n            a,\n            count: 0,\n            [key + "amic"]: true,\n            bump() {\n                this.count = this.count + 1;\n                return this.count;\n            },\n            get double() {\n                return this.count * 2;\n            },\n            set to(value) {\n                this.count = value;\n            }\n        };\n        counter.bump();\n        counter.to = 5;\n        return [counter.a, counter.dynamic, counter.bump(), counter.double];\n    });\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAeWA,SAAA;;WAAAC,UAAU,CAAC;QACZ,MAAMC,CAAC,GAAG,CAAC;QACX,MAAMC,GAAG,GAAG,KAAK;QACjB,MAAMC,OAAO,GAAG;YACdF,CAAC;YACDG,KAAK,EAAE,CAAC;YACR,CAACF,GAAG,GAAG,MAAM,GAAG,IAAI;YACpBG,IAAIA;gBACF,IAAI,CAACD,KAAK,GAAG,IAAI,CAACA,KAAK,GAAG,CAAC;gBAC3B,OAAO,IAAI,CAACA,KAAK;YACnB,CAAC;YACD,IAAIE,MAAMA;gBACR,OAAO,IAAI,CAACF,KAAK,GAAG,CAAC;YACvB,CAAC;YACD,IAAIG,EAAEA,CAACC,KAAa;gBAClB,IAAI,CAACJ,KAAK,GAAGI,KAAK;YACpB;SACD;QACDL,OAAO,CAACE,IAAI,EAAE;QACdF,OAAO,CAACI,EAAE,GAAG,CAAC;QACd,OAAO,CAACJ,OAAO,CAACF,CAAC,EAAEE,OAAO,CAACM,OAAO,EAAEN,OAAO,CAACE,IAAI,EAAE,EAAEF,OAAO,CAACG,MAAM,CAAC;IACrE,CAAC,CAAC;CAAA","names":["$prelude0","createRoot","a","key","counter","count","bump","double","to","value","dynamic"],"ignoreList":[],"sources":["objects/literal-forms.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_3 = {
  id: "2p8ywby9n9kls:46:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { createRoot } = $prelude0();\n    return createRoot(() => {\n        const names = ["a"];\n        const none = null;\n        const o = {\n            inner: {\n                z: 3\n            }\n        };\n        const empty = null;\n        return [names?.[0], none?.[0], o?.inner.z, empty?.inner.z];\n    });\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA6CWA,SAAA;;WAAAC,UAAU,CAAC;QACZ,MAAMC,KAAK,GAAG,CAAC,GAAG,CAA6B;QAC/C,MAAMC,IAAI,GAAG,IAAgC;QAC7C,MAAMC,CAAC,GAAG;YAAEC,KAAK,EAAE;gBAAEC,CAAC,EAAE;aAAC;SAAuC;QAChE,MAAMC,KAAK,GAAG,IAAuC;QACrD,OAAO,CAACL,KAAK,GAAG,CAAC,CAAC,EAAEC,IAAI,GAAG,CAAC,CAAC,EAAEC,CAAC,EAAEC,KAAK,CAACC,CAAC,EAAEC,KAAK,EAAEF,KAAK,CAACC,CAAC,CAAC;IAC5D,CAAC,CAAC;CAAA","names":["$prelude0","createRoot","names","none","o","inner","z","empty"],"ignoreList":[],"sources":["objects/literal-forms.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const cs = prelude.cs;
// An object literal's every form, and optional access, as JavaScript reads
// them.
describe("object literals", () => {
  it("shorthand, methods, accessors, computed keys and `this`", async () => {
    assert.deepEqual(await evaluate(cs.create($module_2, [$prelude_1])), [
      1,
      true,
      6,
      12,
    ]);
  });
  it("`?.[` and a chain mixing `?.` and `.`", async () => {
    assert.deepEqual(await evaluate(cs.create($module_3, [$prelude_1])), [
      "a",
      undefined,
      3,
      undefined,
    ]);
  });
});
