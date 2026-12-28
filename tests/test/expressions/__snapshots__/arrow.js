import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "2q2ukot0c0zyd:5:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => () => {\n    const base = 10;\n    return (one, two) => one + two + base;\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAIiB;IACf,MAAMA,IAAI,GAAG,EAAE;IACf,OAAO,CAACC,GAAW,EAAEC,GAAW,KAAKD,GAAG,GAAGC,GAAG,GAAGF,IAAI;AACvD,CAAC","names":["base","one","two"],"ignoreList":[],"sources":["expressions/arrow.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "module",
};
const $module_2 = {
  id: "2q2ukot0c0zyd:11:33",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAUoCA,QAAA,IAAAA,QAAA,EAAM,EAAE","names":["$splice0"],"ignoreList":[],"sources":["expressions/arrow.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const arrow = cs.create($module_1, []);
it("arrow", async (t) => {
  await snapshotCase(t, "arrow", cs.create($module_2, [arrow]));
});
