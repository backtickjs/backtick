import { it } from "node:test";
import { prelude } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "4tvdo2q0wqhk:5:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createSignal: require("solid-js").createSignal\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAImB;IACRA,YAAA,EAAAC,OAAA,aAAAD;CAAA","names":["createSignal","require"],"ignoreList":[],"sources":["splices/spliced-literal-widens.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "4tvdo2q0wqhk:27:29",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($prelude0, $splice1, $splice2, $splice3) => {\n    const { createSignal } = $prelude0();\n    return () => {\n        const [n, setN] = createSignal($splice1());\n        setN(6);\n        const [c, setC] = createSignal($splice2());\n        setC($splice3());\n        return [n(), c()];\n    };\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA0BgC,CAAAA,SAAA,EAAAC,QAAA,EAAAC,QAAA,EAAAC,QAAA;;WAAA;QAC9B,MAAM,CAACC,CAAC,EAAEC,IAAI,CAAC,GAAGC,YAAY,CAACL,QAAA,EAAK,CAAC;QACrCI,IAAI,CAAC,CAAC,CAAC;QACP,MAAM,CAACE,CAAC,EAAEC,IAAI,CAAC,GAAGF,YAAY,CAACJ,QAAA,EAAY,CAAC;QAC5CM,IAAI,CAACL,QAAA,EAAa,CAAC;QACnB,OAAO,CAACC,CAAC,EAAE,EAAEG,CAAC,EAAE,CAAC;IACnB,CAAC;CAAA","names":["$prelude0","$splice1","$splice2","$splice3","n","setN","createSignal","c","setC"],"ignoreList":[],"sources":["splices/spliced-literal-widens.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "module",
};
const $module_3 = {
  id: "4tvdo2q0wqhk:36:48",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAmCmDA,QAAA,IAAAA,QAAA,EAAqB,EAAE","names":["$splice0"],"ignoreList":[],"sources":["splices/spliced-literal-widens.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const cs = prelude.cs;
// What a splice hands over keeps the width the host gave it.
//
// `const five = 5` has the literal type `5`, and an enum member has its own, so
// a signal built from either would take no other value if the splice retyped what
// it crossed. It does not: `cs.splice` reads its argument unbound, leaving the
// binding to decide the width — `number` for the one, `Color` for the other.
//
// The writes are the assertion, each an error the moment a bound comes back to
// `cs.splice`. An action, so a write is what the script is for: in one that
// returns a value they would be side effects as well, and that error would
// stand beside the one under test.
var Color;
(function (Color) {
  Color[(Color["Red"] = 0)] = "Red";
  Color[(Color["Blue"] = 1)] = "Blue";
})(Color || (Color = {}));
const five = 5;
const splicedLiteralWidens = cs.create($module_2, [
  $prelude_1,
  five,
  Color.Red,
  Color.Blue,
]);
it("splicedLiteralWidens", async (t) => {
  await snapshotCase(
    t,
    "splicedLiteralWidens",
    cs.create($module_3, [splicedLiteralWidens]),
  );
});
