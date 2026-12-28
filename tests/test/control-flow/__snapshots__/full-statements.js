import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "3j48jhbm8glof:6:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createRoot: require("solid-js").createRoot\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAKmB;IACRA,UAAA,EAAAC,OAAA,aAAAD;CAAA","names":["createRoot","require"],"ignoreList":[],"sources":["control-flow/full-statements.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "3j48jhbm8glof:16:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { createRoot } = $prelude0();\n    return createRoot(() => {\n        {\n            var late = 1;\n        }\n        let total = 0;\n        for (var i = 0; i < 3; i = i + 1) {\n            total = total + i;\n        }\n        return late + " " + total + " " + i;\n    });\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAeWA,SAAA;;WAAAC,UAAU,CAAC;QACZ;YACE,IAAIC,IAAI,GAAG,CAAC;QACd;QACA,IAAIC,KAAK,GAAG,CAAC;QACb,KAAK,IAAIC,CAAC,GAAG,CAAC,EAAEA,CAAC,GAAG,CAAC,EAAEA,CAAC,GAAGA,CAAC,GAAG,CAAC,EAAE;YAChCD,KAAK,GAAGA,KAAK,GAAGC,CAAC;QACnB;QACA,OAAOF,IAAI,GAAG,GAAG,GAAGC,KAAK,GAAG,GAAG,GAAGC,CAAC;IACrC,CAAC,CAAC;CAAA","names":["$prelude0","createRoot","late","total","i"],"ignoreList":[],"sources":["control-flow/full-statements.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_3 = {
  id: "3j48jhbm8glof:34:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { createRoot } = $prelude0();\n    return createRoot(() => {\n        let x;\n        const a = 1, b = 2;\n        return [x, a + b];\n    });\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAiCWA,SAAA;;WAAAC,UAAU,CAAC;QACZ,IAAIC,CAAC;QACL,MAAMC,CAAC,GAAG,CAAC,EACTC,CAAC,GAAG,CAAC;QACP,OAAO,CAACF,CAAC,EAAEC,CAAC,GAAGC,CAAC,CAAC;IACnB,CAAC,CAAC;CAAA","names":["$prelude0","createRoot","x","a","b"],"ignoreList":[],"sources":["control-flow/full-statements.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_4 = {
  id: "3j48jhbm8glof:48:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { createRoot } = $prelude0();\n    return createRoot(() => {\n        const seen = [];\n        outer: for (let i = 0; i < 3; i++) {\n            for (let j = 0; j < 3; j++) {\n                if (j === 1)\n                    continue outer;\n                if (i === 2)\n                    break outer;\n                seen.push(i + ":" + j);\n            }\n        }\n        return seen;\n    });\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA+CWA,SAAA;;WAAAC,UAAU,CAAC;QACZ,MAAMC,IAAI,GAAa,EAAE;QACzBC,KAAK,EAAE,KAAK,IAAIC,CAAC,GAAG,CAAC,EAAEA,CAAC,GAAG,CAAC,EAAEA,CAAC,EAAE,EAAE;YACjC,KAAK,IAAIC,CAAC,GAAG,CAAC,EAAEA,CAAC,GAAG,CAAC,EAAEA,CAAC,EAAE,EAAE;gBAC1B,IAAIA,CAAC,KAAK,CAAC;oBAAE,SAASF,KAAK;gBAC3B,IAAIC,CAAC,KAAK,CAAC;oBAAE,MAAMD,KAAK;gBACxBD,IAAI,CAACI,IAAI,CAACF,CAAC,GAAG,GAAG,GAAGC,CAAC,CAAC;YACxB;QACF;QACA,OAAOH,IAAI;IACb,CAAC,CAAC;CAAA","names":["$prelude0","createRoot","seen","outer","i","j","push"],"ignoreList":[],"sources":["control-flow/full-statements.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_5 = {
  id: "3j48jhbm8glof:67:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { createRoot } = $prelude0();\n    return createRoot(() => {\n        const log = [];\n        const run = fail => {\n            try {\n                if (fail)\n                    throw new Error("no");\n                log.push("tried");\n            }\n            catch (error) {\n                log.push("caught");\n            }\n            finally {\n                log.push("finally");\n            }\n        };\n        run(false);\n        run(true);\n        const overridden = (() => {\n            try {\n                return 1;\n            }\n            finally {\n                return 2;\n            }\n        })();\n        return [log, overridden];\n    });\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAkEWA,SAAA;;WAAAC,UAAU,CAAC;QACZ,MAAMC,GAAG,GAAa,EAAE;QACxB,MAAMC,GAAG,GAAIC,IAAa;YACxB,IAAI;gBACF,IAAIA,IAAI;oBAAE,MAAM,IAAIC,KAAK,CAAC,IAAI,CAAC;gBAC/BH,GAAG,CAACI,IAAI,CAAC,OAAO,CAAC;YACnB,CAAC;YAAC,OAAOC,KAAK,EAAE;gBACdL,GAAG,CAACI,IAAI,CAAC,QAAQ,CAAC;YACpB,CAAC;oBAAS;gBACRJ,GAAG,CAACI,IAAI,CAAC,SAAS,CAAC;YACrB;QACF,CAAC;QACDH,GAAG,CAAC,KAAK,CAAC;QACVA,GAAG,CAAC,IAAI,CAAC;QACT,MAAMK,UAAU,GAAG,CAAC;YAClB,IAAI;gBACF,OAAO,CAAC;YACV,CAAC;oBAAS;gBACR,OAAO,CAAC;YACV;QACF,CAAC,GAAG;QACJ,OAAO,CAACN,GAAG,EAAEM,UAAU,CAAC;IAC1B,CAAC,CAAC;CAAA","names":["$prelude0","createRoot","log","run","fail","Error","push","error","overridden"],"ignoreList":[],"sources":["control-flow/full-statements.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_6 = {
  id: "3j48jhbm8glof:98:8",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { createRoot } = $prelude0();\n    return createRoot(() => {\n        try {\n            throw new Error("boom");\n        }\n        catch ({ message }) {\n            return message;\n        }\n    });\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAiGWA,SAAA;;WAAAC,UAAU,CAAC;QACZ,IAAI;YACF,MAAM,IAAIC,KAAK,CAAC,MAAM,CAAC;QACzB,CAAC;QAAC,OAAO,EAAEC,SAAc,EAAE;YACzB,OAAOA,OAAO;QAChB;IACF,CAAC,CAAC;CAAA","names":["$prelude0","createRoot","Error","message"],"ignoreList":[],"sources":["control-flow/full-statements.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const cs = prelude.cs;
// Statements a script writes as any JavaScript function would, each running as
// the language says.
describe("statements", () => {
  it("`var`, scoped to the function, and in a `for` header", async () => {
    assert.equal(await evaluate(cs.create($module_2, [$prelude_1])), "1 3 3");
  });
  it("`let` without an initializer, and several declarators", async () => {
    assert.deepEqual(await evaluate(cs.create($module_3, [$prelude_1])), [
      undefined,
      3,
    ]);
  });
  it("a labeled `break` and `continue`", async () => {
    assert.deepEqual(await evaluate(cs.create($module_4, [$prelude_1])), [
      "0:0",
      "1:0",
    ]);
  });
  it("`finally`, which runs however the block ends", async () => {
    assert.deepEqual(await evaluate(cs.create($module_5, [$prelude_1])), [
      ["tried", "finally", "caught", "finally"],
      2,
    ]);
  });
  it("a destructured `catch` binding", async () => {
    assert.equal(await evaluate(cs.create($module_6, [$prelude_1])), "boom");
  });
});
