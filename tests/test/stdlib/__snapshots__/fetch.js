import { it } from "node:test";
import { prelude } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "2cx1li2y0ubfj:5:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createSignal: require("solid-js").createSignal\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAImB;IACRA,YAAA,EAAAC,OAAA,aAAAD;CAAA","names":["createSignal","require"],"ignoreList":[],"sources":["stdlib/fetch.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "2cx1li2y0ubfj:18:4",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { createSignal } = $prelude0();\n    return () => {\n        const [held, setHeld] = createSignal("waiting");\n        window.fetch("/cases/built-ins/Math/trunc/Math.trunc_Success", {\n            signal: window.AbortSignal.timeout(3000)\n        }).then(response => {\n            if (response.status !== 200) {\n                throw "answered " + response.status;\n            }\n            return response.json();\n        }).then(value => {\n            setHeld(value === null ? "null" : "a value");\n        }).catch(error => {\n            setHeld("failed \u2014 " + String(error));\n        });\n        window.fetch("/cases", {\n            method: "POST",\n            headers: {\n                "content-type": "application/json"\n            },\n            body: JSON.stringify({\n                name: "Math.trunc",\n                passed: true\n            })\n        }).then(response => response.text()).then(text => {\n            setHeld(text);\n        }, error => {\n            setHeld(String(error));\n        });\n        return held();\n    };\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAiBOA,SAAA;;WAAA;QACD,MAAM,CAACC,IAAI,EAAEC,OAAO,CAAC,GAAGC,YAAY,CAAC,SAAS,CAAC;QAE/CC,MAAM,CACHC,KAAK,CAAC,gDAAgD,EAAE;YACvDC,MAAM,EAAEF,MAAM,CAACG,WAAW,CAACC,OAAO,CAAC,IAAI;SACxC,CAAC,CACDC,IAAI,CAAEC,QAAkB;YACvB,IAAIA,QAAQ,CAACC,MAAM,KAAK,GAAG,EAAE;gBAC3B,MAAM,WAAW,GAAGD,QAAQ,CAACC,MAAM;YACrC;YACA,OAAOD,QAAQ,CAACE,IAAI,EAAE;QACxB,CAAC,CAAC,CACDH,IAAI,CAAEI,KAAc;YACnBX,OAAO,CAACW,KAAK,KAAK,IAAI,GAAG,MAAM,GAAG,SAAS,CAAC;QAC9C,CAAC,CAAC,CACDC,KAAK,CAAEC,KAAc;YACpBb,OAAO,CAAC,WAAW,GAAGc,MAAM,CAACD,KAAK,CAAC,CAAC;QACtC,CAAC,CAAC;QAEJX,MAAM,CACHC,KAAK,CAAC,QAAQ,EAAE;YACfY,MAAM,EAAE,MAAM;YACdC,OAAO,EAAE;gBAAE,cAAc,EAAE;aAAoB;YAC/CC,IAAI,EAAEC,IAAI,CAACC,SAAS,CAAC;gBAAEC,IAAI,EAAE,YAAY;gBAAEC,MAAM,EAAE;aAAM;SAC1D,CAAC,CACDd,IAAI,CAAEC,QAAkB,IAAKA,QAAQ,CAACc,IAAI,EAAE,CAAC,CAC7Cf,IAAI,CACFe,IAAY;YACXtB,OAAO,CAACsB,IAAI,CAAC;QACf,CAAC,EACAT,KAAc;YACbb,OAAO,CAACc,MAAM,CAACD,KAAK,CAAC,CAAC;QACxB,CAAC,CACF;QAEH,OAAOd,IAAI,EAAE;IACf,CAAC;CAAA","names":["$prelude0","held","setHeld","createSignal","window","fetch","signal","AbortSignal","timeout","then","response","status","json","value","catch","error","String","method","headers","body","JSON","stringify","name","passed","text"],"ignoreList":[],"sources":["stdlib/fetch.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const cs = prelude.cs;
// The platform's own `fetch`: a status is failed on by throwing, and so is a
// body that is not JSON, and either reaches the `catch`.
//
// An arrow rather than a call, so what this pins is the bundling and the
// typechecking: nothing is asked of a network to snapshot a value.
it("fetchRequests", async (t) => {
  await snapshotCase(t, "fetchRequests", cs.create($module_2, [$prelude_1]));
});
