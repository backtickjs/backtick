import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "6srvbrbx9mq",
  code: "(module, exports, require) => {\nexports.default = $splice0 => $splice0();\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBAS2CA,QAAA,IAAAA,QAAA,EAAM","names":["$splice0"],"ignoreList":[],"sources":["splices/splice-string.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
// A runtime string splice inlines as itself — quotes, newlines, and
// backslashes intact.
const value = 'say "hi"\n\\done';
it("spliceString", async (t) => {
  await snapshotCase(t, "spliceString", cs.create($module_1, [value]));
});
