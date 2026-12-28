import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "1jrltlotu1ti3:6:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => class Point {\n    x;\n    constructor(x) {\n        this.x = x;\n    }\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAKiB,YAAMA,KAAK;IACLC,CAAA;IAArBC,YAAqBD,CAAS;QAAT,KAAAA,CAAC,GAADA,CAAC;IAAW;CAClC","names":["Point","x","constructor"],"ignoreList":[],"sources":["objects/class-identity.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "module",
};
const $module_2 = {
  id: "1jrltlotu1ti3:10:24",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => class Made {\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAS2B,YAAMA,IAAI;CAAG","names":["Made"],"ignoreList":[],"sources":["objects/class-identity.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "function",
};
const $module_3 = {
  id: "1jrltlotu1ti3:12:42",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => class Holder {\n    value = $splice0();\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAW6CA,QAAA,UAAMC,MAAM;IACvDC,KAAK,GAAGF,QAAA,EAAM;CACf","names":["$splice0","Holder","value"],"ignoreList":[],"sources":["objects/class-identity.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_4 = {
  id: "1jrltlotu1ti3:16:24",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => () => {\n    const make = label => $splice0(label);\n    const A = make("a");\n    return [A === make("b"), new A().name];\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAe2BA,QAAA;IACzB,MAAMC,IAAI,GAAIC,KAAa,IACzBF,QAAA,CAAAE,KAAA,CAEG;IACL,MAAMC,CAAC,GAAGF,IAAI,CAAC,GAAG,CAAC;IACnB,OAAO,CAACE,CAAC,KAAKF,IAAI,CAAC,GAAG,CAAC,EAAE,IAAIE,CAAC,EAAE,CAACC,IAAI,CAAC;AACxC,CAAC","names":["$splice0","make","label","A","name"],"ignoreList":[],"sources":["objects/class-identity.test.tsx"]}',
  params: [{ kind: "splice", bindings: ["label$1jrltlotu1ti3$4"] }],
  dependencies: [],
  scope: "module",
};
const $module_5 = {
  id: "1jrltlotu1ti3:18:6",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $capture0 => class Labelled {\n    name = $capture0;\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAiBSA,SAAA,UAAMC,QAAQ;IACjBC,IAAI,GAAGF,SAAK;CACb","names":["$capture0","Labelled","name"],"ignoreList":[],"sources":["objects/class-identity.test.tsx"]}',
  params: [{ kind: "capture", key: "label$1jrltlotu1ti3$4" }],
  dependencies: [],
  scope: "module",
};
const $module_6 = {
  id: "1jrltlotu1ti3:25:18",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => () => {\n    const n = 2;\n    return new ($splice0(n))().value;\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAwBqBA,QAAA;IACnB,MAAMC,CAAC,GAAG,CAAC;IACX,OAAO,KAAID,QAAA,CAAAC,CAAA,CAAgB,GAAE,CAACC,KAAK;AACrC,CAAC","names":["$splice0","n","value"],"ignoreList":[],"sources":["objects/class-identity.test.tsx"]}',
  params: [{ kind: "splice", bindings: ["n$1jrltlotu1ti3$7"] }],
  dependencies: [],
  scope: "module",
};
const $module_7 = {
  id: "1jrltlotu1ti3:27:22",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $capture0 => $capture0;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA0ByBA,SAAA,IAAAA,SAAC","names":["$capture0"],"ignoreList":[],"sources":["objects/class-identity.test.tsx"]}',
  params: [{ kind: "capture", key: "n$1jrltlotu1ti3$7" }],
  dependencies: [],
  scope: "module",
};
const $module_8 = {
  id: "1jrltlotu1ti3:33:32",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1) => $splice0() === $splice1();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAgCmC,CAAAA,QAAA,EAAAC,QAAA,KAAAD,QAAA,EAAM,KAAKC,QAAA,EAAM","names":["$splice0","$splice1"],"ignoreList":[],"sources":["objects/class-identity.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
const $module_9 = {
  id: "1jrltlotu1ti3:37:32",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1) => $splice0() === $splice1();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAoCmC,CAAAA,QAAA,EAAAC,QAAA,KAAAD,QAAA,EAAc,KAAKC,QAAA,EAAc","names":["$splice0","$splice1"],"ignoreList":[],"sources":["objects/class-identity.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
const $module_10 = {
  id: "1jrltlotu1ti3:41:32",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAwCmCA,QAAA,IAAAA,QAAA,EAAgB,EAAE","names":["$splice0"],"ignoreList":[],"sources":["objects/class-identity.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_11 = {
  id: "1jrltlotu1ti3:46:33",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA6CoCA,QAAA,IAAAA,QAAA,EAAU,EAAE","names":["$splice0"],"ignoreList":[],"sources":["objects/class-identity.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const Point = cs.create($module_1, []);
const makeClass = () => cs.create($module_2, []);
const holder = (value) => cs.create($module_3, [value]);
const labelledClasses = cs.create($module_4, [cs.create($module_5, [])]);
const heldValue = cs.create($module_6, [holder(cs.create($module_7, []))]);
// A class is one class for the bundle, as a module-level class is.
describe("a class script", () => {
  it("is the same class at every read", async () => {
    assert.equal(await evaluate(cs.create($module_8, [Point, Point])), true);
  });
  it("is one class per script, not per code", async () => {
    assert.equal(
      await evaluate(cs.create($module_9, [makeClass(), makeClass()])),
      false,
    );
  });
  it("is made at each run where it captures", async () => {
    const same = await evaluate(cs.create($module_10, [labelledClasses]));
    assert.deepEqual(same, [false, "a"]);
  });
  it("is made where it's read when it's handed a capture", async () => {
    const value = await evaluate(cs.create($module_11, [heldValue]));
    assert.equal(value, 2);
  });
});
