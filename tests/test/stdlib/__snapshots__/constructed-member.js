import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs, createImport } from "@backtickjs/core";
import { evaluate } from "../evaluate.ts";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "1vu91rhsgiaac:7:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAMiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["stdlib/constructed-member.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module1 = {
  id: "1vu91rhsgiaac:15:17",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1) => $splice0().createRoot(() => new ($splice1().Circle)(2).diameter);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAcoB,CAAAA,QAAA,EAAAC,QAAA,KAAAD,QAAA,EAAM,CAACE,UAAU,CAAC,MAAM,KAAID,QAAA,EAAS,CAACE,MAAM,EAAC,CAAC,CAAC,CAACC,QAAQ,CAAC","names":["$splice0","$splice1","createRoot","Circle","diameter"],"ignoreList":[],"sources":["stdlib/constructed-member.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "module",
};
const Solid = cs.create($module0, []);
// A class reached through a member of a spliced value, as `Animated.Value`
// is. `new` takes the member, not the splice: the splice reads as one value.
const geometry = createImport({
  name: "geometry",
  from: "app",
  version: "1.0.0",
});
const diameter = cs.create($module1, [Solid, geometry]);
it("constructedMember", async (t) => {
  await snapshotCase(t, "constructedMember", diameter);
});
describe("a class constructed through a spliced value's member", () => {
  it("is constructed on the client", async () => {
    assert.equal(await evaluate(diameter), 4);
  });
});
