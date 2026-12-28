import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { evaluate } from "../evaluate.ts";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "1yawp6xeyukft:7:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAMiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["stdlib/constructed-member.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "1yawp6xeyukft:11:17",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("app").geometry;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAUoB,MAAAA,OAAO,CAAC,KAAK,CAAC,CAACC,QAAQ","names":["require","geometry"],"ignoreList":[],"sources":["stdlib/constructed-member.test.tsx"]}',
  params: [],
  dependencies: ["app"],
  scope: "module",
};
const $module_3 = {
  id: "1yawp6xeyukft:13:17",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1) => $splice0().createRoot(() => new ($splice1().Circle)(2).diameter);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAYoB,CAAAA,QAAA,EAAAC,QAAA,KAAAD,QAAA,EAAM,CAACE,UAAU,CAAC,MAAM,KAAID,QAAA,EAAS,CAACE,MAAM,EAAC,CAAC,CAAC,CAACC,QAAQ,CAAC","names":["$splice0","$splice1","createRoot","Circle","diameter"],"ignoreList":[],"sources":["stdlib/constructed-member.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "module",
};
const Solid = cs.create($module_1, []);
// A class reached through a member of a spliced value, as `Animated.Value`
// is. `new` takes the member, not the splice: the splice reads as one value.
const geometry = cs.create($module_2, []);
const diameter = cs.create($module_3, [Solid, geometry]);
it("constructedMember", async (t) => {
  await snapshotCase(t, "constructedMember", diameter);
});
describe("a class constructed through a spliced value's member", () => {
  it("is constructed on the client", async () => {
    assert.equal(await evaluate(diameter), 4);
  });
});
