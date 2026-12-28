import { jsx as _jsx } from "@backtickjs/jsx-solid/jsx-runtime";
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { evaluate } from "../evaluate.ts";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "3iowh8ijl3zoa:7:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAMiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["once/expanded.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "3iowh8ijl3zoa:15:9",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => "default";\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAcY,eAAS","names":[],"ignoreList":[],"sources":["once/expanded.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "function",
};
const $module_3 = {
  id: "3iowh8ijl3zoa:18:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => ({\n    fallback: $splice0()\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAiBiBA,QAAA,KAAC;IAAEC,QAAQ,EAAED,QAAA;CAAkB,CAAC","names":["$splice0","fallback"],"ignoreList":[],"sources":["once/expanded.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "module",
};
const $module_4 = {
  id: "3iowh8ijl3zoa:19:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1) => [$splice0(), $splice1()];\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAkBiB,CAAAA,QAAA,EAAAC,QAAA,MAACD,QAAA,EAAM,EAAEC,QAAA,EAAM,CAAC","names":["$splice0","$splice1"],"ignoreList":[],"sources":["once/expanded.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "module",
};
const $module_5 = {
  id: "3iowh8ijl3zoa:25:6",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1) => $splice0().createRoot(() => $splice1());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAwBS,CAAAA,QAAA,EAAAC,QAAA,KAAAD,QAAA,EAAM,CAACE,UAAU,CAAC,MAAMD,QAAA,EAAM,CAAC","names":["$splice0","$splice1","createRoot"],"ignoreList":[],"sources":["once/expanded.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
const Solid = cs.create($module_1, []);
// A server component spliced into a script: the script is one value, so the
// component runs once however many places read the value.
let runs = 0;
async function Default() {
  runs = runs + 1;
  return cs.create($module_2, []);
}
const theme = cs.create($module_3, [_jsx(Default, {})]);
const twice = cs.create($module_4, [theme, theme]);
describe("a server component in a script", () => {
  it("runs once for the bundle", async () => {
    runs = 0;
    const pair = await evaluate(cs.create($module_5, [Solid, twice]));
    assert.equal(runs, 1);
    assert.equal(pair[0], pair[1]);
    assert.equal(pair[0].fallback, "default");
  });
});
it("expanded", async (t) => {
  await snapshotCase(t, "expanded", twice);
});
