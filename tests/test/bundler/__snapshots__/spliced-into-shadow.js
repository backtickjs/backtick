import assert from "node:assert/strict";
import { it } from "node:test";
import { build } from "@backtickjs/bundler";
import { cs } from "@backtickjs/core";
const $module_1 = {
  id: "2f3qra7dkast2:33:13",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1) => () => {\n    const total = 1;\n    const first = $splice0(total);\n    {\n        const total = 2;\n        return first + total + $splice1();\n    }\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAgCgB,CAAAA,QAAA,EAAAC,QAAA;IACR,MAAMC,KAAK,GAAG,CAAC;IACf,MAAMC,KAAK,GAAGH,QAAA,CAAAE,KAAA,CAAkB;IAChC;QACE,MAAMA,KAAK,GAAG,CAAC;QACf,OAAOC,KAAK,GAAGD,KAAK,GAAGD,QAAA,EAAU;IACnC;AACF,CAAC","names":["$splice0","$splice1","total","first"],"ignoreList":[],"sources":["bundler/spliced-into-shadow.test.tsx"]}',
  params: [
    { kind: "splice", bindings: ["total$2f3qra7dkast2$0"] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
const $module_2 = {
  id: "2f3qra7dkast2:35:29",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $capture0 => $capture0;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAkCgCA,SAAA,IAAAA,SAAK","names":["$capture0"],"ignoreList":[],"sources":["bundler/spliced-into-shadow.test.tsx"]}',
  params: [{ kind: "capture", key: "total$2f3qra7dkast2$0" }],
  dependencies: [],
  scope: "function",
};
// A fragment written under the outer `total`, carried by host code into a hole
// inside a block that shadows it.
//
// Refused. The binding is still in scope there, and the bundler could reach it
// by renaming the inner one — which is what it used to do, quietly returning 5
// where the fragment meant 4. But no JavaScript can name a shadowed binding
// from inside the scope that shadows it, and a bundle should not be able to say
// what its source cannot. The behaviour itself is ordinary — a closure written
// in the outer scope and called in the inner does exactly this — so the fix is
// to splice the fragment where its binding is not shadowed.
let carried;
const keep = (fragment) => {
  carried = fragment;
  return fragment;
};
const again = () => {
  if (carried === undefined) {
    throw new Error("the first hole runs first");
  }
  return carried;
};
it("refuses a capture spliced where it is shadowed", async () => {
  await assert.rejects(
    build({
      input: cs.create($module_1, [keep(cs.create($module_2, [])), again()]),
      modules: {},
    }),
    {
      message:
        "Can't thread the capture `total`: no enclosing script supplies it. This also happens when a fragment is spliced where another `total` shadows it.",
    },
  );
});
