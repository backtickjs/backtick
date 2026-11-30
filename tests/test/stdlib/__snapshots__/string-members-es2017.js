import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "3rikkn205qa8p:8:28",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => () => {\n    const word = "ab";\n    return {\n        padded: word.padStart(4) + "|" + word.padEnd(5, "-="),\n        trimmed: "  x  ".trimStart() + "|" + "  x  ".trimEnd() + "|",\n        at: [word.at(0), word.at(-1), word.at(5)],\n        replaced: "a.b.c".replaceAll(".", "/"),\n        replacedBy: "a.b".replaceAll(".", (found, offset) => "" + offset)\n    };\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAO+B;IAC7B,MAAMA,IAAI,GAAG,IAAI;IACjB,OAAO;QACLC,MAAM,EAAED,IAAI,CAACE,QAAQ,CAAC,CAAC,CAAC,GAAG,GAAG,GAAGF,IAAI,CAACG,MAAM,CAAC,CAAC,EAAE,IAAI,CAAC;QACrDC,OAAO,EAAE,OAAO,CAACC,SAAS,EAAE,GAAG,GAAG,GAAG,OAAO,CAACC,OAAO,EAAE,GAAG,GAAG;QAC5DC,EAAE,EAAE,CAACP,IAAI,CAACO,EAAE,CAAC,CAAC,CAAC,EAAEP,IAAI,CAACO,EAAE,CAAC,CAAC,CAAC,CAAC,EAAEP,IAAI,CAACO,EAAE,CAAC,CAAC,CAAC,CAAC;QACzCC,QAAQ,EAAE,OAAO,CAACC,UAAU,CAAC,GAAG,EAAE,GAAG,CAAC;QACtCC,UAAU,EAAE,KAAK,CAACD,UAAU,CAAC,GAAG,EAAE,CAACE,KAAK,EAAEC,MAAM,KAAK,EAAE,GAAGA,MAAM;KACjE;AACH,CAAC","names":["word","padded","padStart","padEnd","trimmed","trimStart","trimEnd","at","replaced","replaceAll","replacedBy","found","offset"],"ignoreList":[],"sources":["stdlib/string-members-es2017.test.tsx"]}',
  dependencies: [],
  params: [],
  kind: "function",
  scope: "module",
};
const $module1 = {
  id: "3rikkn205qa8p:20:47",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAmBkDA,QAAA,IAAAA,QAAA,EAAoB,EAAE","names":["$splice0"],"ignoreList":[],"sources":["stdlib/string-members-es2017.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
// The string members after ES2015 that read a string without changing
// anything: padding, trimming one end, reading by position, and replacing
// every occurrence.
const stringMembersEs2017 = cs.create($module0, []);
it("stringMembersEs2017", async (t) => {
  await snapshotCase(
    t,
    "stringMembersEs2017",
    cs.create($module1, [stringMembersEs2017]),
  );
});
