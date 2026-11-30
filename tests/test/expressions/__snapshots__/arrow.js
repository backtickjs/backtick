import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "2nhd10hh7ao71:9:4",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => (() => {\n    const base = 10;\n    return (one, two) => one + two + base;\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAQO,OAAC;IACF,MAAMA,IAAI,GAAG,EAAE;IACf,OAAO,CAACC,GAAW,EAAEC,GAAW,KAAKD,GAAG,GAAGC,GAAG,GAAGF,IAAI;AACvD,CAAC,GAAG","names":["base","one","two"],"ignoreList":[],"sources":["expressions/arrow.test.tsx"]}',
  dependencies: [],
  params: [],
  kind: "expression",
  scope: "function",
};
it("arrow", async (t) => {
  await snapshotCase(t, "arrow", cs.create($module0, []));
});
