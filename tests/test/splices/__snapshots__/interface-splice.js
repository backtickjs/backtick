import assert from "node:assert/strict";
import { it } from "node:test";
import { build } from "@backtickjs/bundler";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "3h56g59u9set3:12:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAWiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["splices/interface-splice.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "3h56g59u9set3:29:4",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1, $splice2, $splice3) => $splice0().createRoot(() => $splice1().title + " " + $splice2().done + " " + $splice3().tags[0]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA4BO,CAAAA,QAAA,EAAAC,QAAA,EAAAC,QAAA,EAAAC,QAAA,KAAAH,QAAA,EAAM,CAACI,UAAU,CAClB,MAAMH,QAAA,EAAK,CAACI,KAAK,GAAG,GAAG,GAAGH,QAAA,EAAK,CAACI,IAAI,GAAG,GAAG,GAAGH,QAAA,EAAK,CAACI,IAAI,CAAC,CAAC,CAAC,CAC3D","names":["$splice0","$splice1","$splice2","$splice3","createRoot","title","done","tags"],"ignoreList":[],"sources":["splices/interface-splice.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
const $module_3 = {
  id: "3h56g59u9set3:40:36",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => "computed";\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAuCuC,gBAAU","names":[],"ignoreList":[],"sources":["splices/interface-splice.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "module",
};
const $module_4 = {
  id: "3h56g59u9set3:46:4",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1) => $splice0().createRoot(() => $splice1().label.toUpperCase());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA6CO,CAAAA,QAAA,EAAAC,QAAA,KAAAD,QAAA,EAAM,CAACE,UAAU,CAAC,MAAMD,QAAA,EAAS,CAACE,KAAK,CAACC,WAAW,EAAE,CAAC","names":["$splice0","$splice1","createRoot","label","toUpperCase"],"ignoreList":[],"sources":["splices/interface-splice.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
const $module_5 = {
  id: "3h56g59u9set3:60:23",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0().title;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA2D0BA,QAAA,IAAAA,QAAA,EAAW,CAACC,KAAK","names":["$splice0","title"],"ignoreList":[],"sources":["splices/interface-splice.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "module",
};
const $module_6 = {
  id: "3h56g59u9set3:75:40",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA0E2CA,QAAA,IAAAA,QAAA,EAAK","names":["$splice0"],"ignoreList":[],"sources":["splices/interface-splice.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const Solid = cs.create($module_1, []);
const todo = { title: "Ship 0.1.5", done: false, tags: ["release"] };
it("interfaceSplice", async (t) => {
  await snapshotCase(
    t,
    "interfaceSplice",
    cs.create($module_2, [Solid, todo, todo, todo]),
  );
});
const labelled = { label: cs.create($module_3, []) };
it("interfaceScriptMember", async (t) => {
  await snapshotCase(
    t,
    "interfaceScriptMember",
    cs.create($module_4, [Solid, labelled]),
  );
});
const withMethod = { title: "t", shout: () => "T" };
// @ts-expect-error: Argument of type 'WithMethod' is not assignable to parameter of type 'Spliceable'.
export const refused = cs.create($module_5, [withMethod]);
// `SplicesAs<T>` checks a value as a splice does, so an interface satisfies
// it, and one with a method doesn't.
export const checked = todo;
// @ts-expect-error: Type 'WithMethod' does not satisfy the expected type
export const checkedMethod = withMethod;
// `Spliceable` alone matches an object through an index signature, which
// TypeScript never gives an interface.
// @ts-expect-error: Type 'Todo' does not satisfy the expected type 'Spliceable'.
export const unchecked = todo;
// A script takes what a splice takes.
it("bundles an interface spliced into a script", async () => {
  const { code } = await build({
    input: cs.create($module_6, [todo]),
    modules: {},
  });
  assert.match(code, /"Ship 0\.1\.5"/);
});
// Never called: refused by the types, it would be refused when bundling too.
export const refusedInput = () =>
  build({
    // @ts-expect-error: Type 'WithMethod' is not assignable to type 'Spliceable'.
    input: withMethod,
    modules: {},
  });
