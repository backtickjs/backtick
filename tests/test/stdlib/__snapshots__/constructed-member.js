import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import { evaluate } from "../evaluate.ts";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "vsm7e8fvf49w:7:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createRoot: require("solid-js").createRoot,\n    geometry: require("app").geometry\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAMmB;IACRA,UAAA,EAAAC,OAAA,aAAAD,UAAA;IACAE,QAAA,EAAAD,OAAA,QAAAC;CAAA","names":["createRoot","require","geometry"],"ignoreList":[],"sources":["stdlib/constructed-member.test.tsx"]}',
  params: [],
  dependencies: ["solid-js", "app"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "vsm7e8fvf49w:15:17",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { createRoot, geometry } = $prelude0();\n    return createRoot(() => new geometry.Circle(2).diameter);\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAcoBA,SAAA;;WAAAC,UAAU,CAAC,MAAM,IAAIC,QAAQ,CAACC,MAAM,CAAC,CAAC,CAAC,CAACC,QAAQ,CAAC;CAAA","names":["$prelude0","createRoot","geometry","Circle","diameter"],"ignoreList":[],"sources":["stdlib/constructed-member.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "module",
};
const cs = prelude.cs;
// A class reached through a member of a spliced value, as `Animated.Value`
// is. `new` takes the member, not the splice: the splice reads as one value.
const diameter = cs.create($module_2, [$prelude_1]);
it("constructedMember", async (t) => {
  await snapshotCase(t, "constructedMember", diameter);
});
describe("a class constructed through a spliced value's member", () => {
  it("is constructed on the client", async () => {
    assert.equal(await evaluate(diameter), 4);
  });
});
