import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "19irnxb6ny8l0",
  code: "(module, exports, require) => {\nexports.default = () => 1;\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBAKuC,OAAC","names":[],"ignoreList":[],"sources":["expressions/constant.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "function",
};
it("constant", async (t) => {
  await snapshotCase(t, "constant", cs.create($module_1, []));
});
