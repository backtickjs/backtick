import assert from "node:assert/strict";
import { it } from "node:test";
import { build } from "@backtickjs/bundler";
import { prelude } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "21zhg8dde9uvw:12:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createRoot: require("solid-js").createRoot\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAWmB;IACRA,UAAA,EAAAC,OAAA,aAAAD;CAAA","names":["createRoot","require"],"ignoreList":[],"sources":["splices/interface-splice.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "21zhg8dde9uvw:31:4",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($prelude0, $splice1, $splice2, $splice3) => {\n    const { createRoot } = $prelude0();\n    return createRoot(() => $splice1().title + " " + $splice2().done + " " + $splice3().tags[0]);\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA8BO,CAAAA,SAAA,EAAAC,QAAA,EAAAC,QAAA,EAAAC,QAAA;;WAAAC,UAAU,CAAC,MAAMH,QAAA,EAAK,CAACI,KAAK,GAAG,GAAG,GAAGH,QAAA,EAAK,CAACI,IAAI,GAAG,GAAG,GAAGH,QAAA,EAAK,CAACI,IAAI,CAAC,CAAC,CAAC,CAAC;CAAA","names":["$prelude0","$splice1","$splice2","$splice3","createRoot","title","done","tags"],"ignoreList":[],"sources":["splices/interface-splice.test.tsx"]}',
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
  id: "21zhg8dde9uvw:40:36",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => "computed";\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAuCuC,gBAAU","names":[],"ignoreList":[],"sources":["splices/interface-splice.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "module",
};
const $module_4 = {
  id: "21zhg8dde9uvw:46:4",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($prelude0, $splice1) => {\n    const { createRoot } = $prelude0();\n    return createRoot(() => $splice1().label.toUpperCase());\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA6CO,CAAAA,SAAA,EAAAC,QAAA;;WAAAC,UAAU,CAAC,MAAMD,QAAA,EAAS,CAACE,KAAK,CAACC,WAAW,EAAE,CAAC;CAAA","names":["$prelude0","$splice1","createRoot","label","toUpperCase"],"ignoreList":[],"sources":["splices/interface-splice.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
const $module_5 = {
  id: "21zhg8dde9uvw:60:23",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0().title;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA2D0BA,QAAA,IAAAA,QAAA,EAAW,CAACC,KAAK","names":["$splice0","title"],"ignoreList":[],"sources":["splices/interface-splice.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "module",
};
const $module_6 = {
  id: "21zhg8dde9uvw:75:40",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA0E2CA,QAAA,IAAAA,QAAA,EAAK","names":["$splice0"],"ignoreList":[],"sources":["splices/interface-splice.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const cs = prelude.cs;
const todo = { title: "Ship 0.1.5", done: false, tags: ["release"] };
it("interfaceSplice", async (t) => {
  await snapshotCase(
    t,
    "interfaceSplice",
    cs.create($module_2, [$prelude_1, todo, todo, todo]),
  );
});
const labelled = { label: cs.create($module_3, []) };
it("interfaceScriptMember", async (t) => {
  await snapshotCase(
    t,
    "interfaceScriptMember",
    cs.create($module_4, [$prelude_1, labelled]),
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
