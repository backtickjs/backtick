import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "1g1rljfumeqmf:5:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAIiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["splices/spliced-literal-widens.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "1g1rljfumeqmf:25:29",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1, $splice2, $splice3, $splice4) => () => {\n    const [n, setN] = $splice0().createSignal($splice1());\n    setN(6);\n    const [c, setC] = $splice2().createSignal($splice3());\n    setC($splice4());\n    return [n(), c()];\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAwBgC,CAAAA,QAAA,EAAAC,QAAA,EAAAC,QAAA,EAAAC,QAAA,EAAAC,QAAA;IAC9B,MAAM,CAACC,CAAC,EAAEC,IAAI,CAAC,GAAGN,QAAA,EAAM,CAACO,YAAY,CAACN,QAAA,EAAK,CAAC;IAC5CK,IAAI,CAAC,CAAC,CAAC;IACP,MAAM,CAACE,CAAC,EAAEC,IAAI,CAAC,GAAGP,QAAA,EAAM,CAACK,YAAY,CAACJ,QAAA,EAAY,CAAC;IACnDM,IAAI,CAACL,QAAA,EAAa,CAAC;IACnB,OAAO,CAACC,CAAC,EAAE,EAAEG,CAAC,EAAE,CAAC;AACnB,CAAC","names":["$splice0","$splice1","$splice2","$splice3","$splice4","n","setN","createSignal","c","setC"],"ignoreList":[],"sources":["splices/spliced-literal-widens.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "module",
};
const $module_3 = {
  id: "1g1rljfumeqmf:34:48",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAiCmDA,QAAA,IAAAA,QAAA,EAAqB,EAAE","names":["$splice0"],"ignoreList":[],"sources":["splices/spliced-literal-widens.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const Solid = cs.create($module_1, []);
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
  Solid,
  five,
  Solid,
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
