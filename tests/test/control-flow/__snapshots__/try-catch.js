import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "1i3i3yvffbfn4:9:4",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => (() => {\n    const message = "boom";\n    try {\n        throw message;\n    }\n    catch (error) {\n        if (error === message) {\n            return "caught boom";\n        }\n        return "caught something else";\n    }\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAQO,OAAC;IACF,MAAMA,OAAO,GAAG,MAAM;IACtB,IAAI;QACF,MAAMA,OAAO;IACf,CAAC;IAAC,OAAOC,KAAK,EAAE;QACd,IAAIA,KAAK,KAAKD,OAAO,EAAE;YACrB,OAAO,aAAa;QACtB;QACA,OAAO,uBAAuB;IAChC;AACF,CAAC,GAAG","names":["message","error"],"ignoreList":[],"sources":["control-flow/try-catch.test.tsx"]}',
  dependencies: [],
  params: [],
  kind: "expression",
  scope: "function",
};
it("tryCatch", async (t) => {
  await snapshotCase(t, "tryCatch", cs.create($module0, []));
});
