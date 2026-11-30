import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module0 = {
  id: "2lbnr65iwftpe:15:41",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0() + "!";\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAc4CA,QAAA,IAAAA,QAAA,EAAwB,GAAG,GAAG","names":["$splice0"],"ignoreList":[],"sources":["splices/await-in-splice.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
const $module1 = {
  id: "2lbnr65iwftpe:18:32",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => () => {\n    const greeting = $splice0();\n    return greeting + "!";\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAiBmCA,QAAA;IACjC,MAAMC,QAAQ,GAAGD,QAAA,EAAwB;IACzC,OAAOC,QAAQ,GAAG,GAAG;AACvB,CAAC","names":["$splice0","greeting"],"ignoreList":[],"sources":["splices/await-in-splice.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "function",
  scope: "module",
};
const $module2 = {
  id: "2lbnr65iwftpe:27:4",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0()();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA0BOA,QAAA,IAAAA,QAAA,EAAwB,EAAE","names":["$splice0"],"ignoreList":[],"sources":["splices/await-in-splice.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
const $module3 = {
  id: "2lbnr65iwftpe:33:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<b>`);\nexports.default = () => props => (() => {\n    var _el$ = _tmpl$();\n    (0, web_2.insert)(_el$, () => props.children);\n    return _el$;\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBAgCiB,MAACA,KAAgC;IAAA,IAAAC,IAAA,GAAAC,MAAA;IAAAC,gBAAA,EAAAF,IAAA,QAASD,KAAK,CAACI,QAAQ;IAAA,OAAAH,IAAA;AAAA,IAAK","names":["props","_el$","_tmpl$","_$insert","children"],"ignoreList":[],"sources":["splices/await-in-splice.test.tsx"]}',
  dependencies: ["solid-js/web"],
  params: [],
  kind: "function",
  scope: "module",
};
const $module4 = {
  id: "2lbnr65iwftpe:39:4",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = ($splice0, $splice1) => ($Badge => (0, web_1.createComponent)($Badge, {\n    get children() {\n        return $splice1();\n    }\n}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAsCO,CAAAA,QAAA,EAAAC,QAAA,MAAAC,MAAA,IAAAC,yBAAA,EAACD,MAAM;IAAA,IAAAE;QAAA,OAAEH,QAAA,EAAwB;IAAA;CAAA,CAAU,EAA1CD,QAAA,EAAM,CAAoC","names":["$splice0","$splice1","$Badge","_$createComponent","children"],"ignoreList":[],"sources":["splices/await-in-splice.test.tsx"]}',
  dependencies: ["solid-js/web"],
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  kind: "expression",
  scope: "function",
};
const $module5 = {
  id: "2lbnr65iwftpe:49:4",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<p>`);\nexports.default = ($splice0, $splice1) => (() => {\n    var _el$ = _tmpl$();\n    (0, web_3.insert)(_el$, $splice0, null);\n    (0, web_3.insert)(_el$, () => [1, 2].map(n => ($Badge => (0, web_2.createComponent)($Badge, {\n        children: n\n    }))($splice1())), null);\n    return _el$;\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAgDO,CAAAA,QAAA,EAAAC,QAAA;IAAA,IAAAC,IAAA,GAAAC,MAAA;IAAAC,gBAAA,EAAAF,IAAA,EAEEF,QAAA;IAAAI,gBAAA,EAAAF,IAAA,QACA,CAAC,CAAC,EAAE,CAAC,CAAC,CAACG,GAAG,CAAEC,CAAS,IACpB,CAAAC,MAAA,IAAAC,yBAAA,EAACD,MAAM;QAAAE,QAAA,EAAEH;KAAC,CAAU,EAAnBL,QAAA,EAAM,CACR,CAAC;IAAA,OAAAC,IAAA;AAAA,IAEL","names":["$splice0","$splice1","_el$","_tmpl$","_$insert","map","n","$Badge","_$createComponent","children"],"ignoreList":[],"sources":["splices/await-in-splice.test.tsx"]}',
  dependencies: ["solid-js/web"],
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  kind: "expression",
  scope: "function",
};
const $module6 = {
  id: "2lbnr65iwftpe:67:4",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => (() => $splice0() + "!")();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAkEOA,QAAA,KAAC,MAAMA,QAAA,EAAwB,GAAG,GAAG,GAAG","names":["$splice0"],"ignoreList":[],"sources":["splices/await-in-splice.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
const $module7 = {
  id: "2lbnr65iwftpe:75:4",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => name => $splice0() + ", " + name;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA0EOA,QAAA,IAACC,IAAY,IAAKD,QAAA,EAAwB,GAAG,IAAI,GAAGC,IAAI","names":["$splice0","name"],"ignoreList":[],"sources":["splices/await-in-splice.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "function",
  scope: "function",
};
const $module8 = {
  id: "2lbnr65iwftpe:83:4",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => [1, 2].map(n => $splice0() + n);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAkFOA,QAAA,KAAC,CAAC,EAAE,CAAC,CAAC,CAACC,GAAG,CAAEC,CAAS,IAAKF,QAAA,EAAwB,GAAGE,CAAC,CAAC","names":["$splice0","map","n"],"ignoreList":[],"sources":["splices/await-in-splice.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
const $module9 = {
  id: "2lbnr65iwftpe:88:17",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0() + "?";\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAuFoBA,QAAA,IAAAA,QAAA,EAAqC,GAAG,GAAG","names":["$splice0"],"ignoreList":[],"sources":["splices/await-in-splice.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
const $module10 = {
  id: "2lbnr65iwftpe:88:22",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0() + "!";\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAuFyBA,QAAA,IAAAA,QAAA,EAAwB,GAAG,GAAG","names":["$splice0"],"ignoreList":[],"sources":["splices/await-in-splice.test.tsx"]}',
  dependencies: [],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
const $module11 = {
  id: "2lbnr65iwftpe:96:46",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => fetch("/rows");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA+FiD,MAAAA,KAAK,CAAC,OAAO,CAAC","names":["fetch"],"ignoreList":[],"sources":["splices/await-in-splice.test.tsx"]}',
  dependencies: [],
  params: [],
  kind: "expression",
  scope: "function",
};
async function fetchGreeting() {
  return "hello";
}
// A spliced host expression evaluates in the template's own scope — the
// compiled output wraps it in no function — so `await` works wherever the
// template itself may await, here in an async test, whether the script is an
// expression or has statements.
it("awaitInSplice", async (t) => {
  await snapshotCase(
    t,
    "awaitInSplice",
    cs.create($module0, [await fetchGreeting()]),
  );
});
const awaitInStatementsSplice = cs.create($module1, [await fetchGreeting()]);
it("awaitInStatementsSplice", async (t) => {
  await snapshotCase(
    t,
    "awaitInStatementsSplice",
    cs.create($module2, [awaitInStatementsSplice]),
  );
});
// The same `await`, in a splice that is a child of a component tag, which
// the typechecker reads as JSX in a function of its own: awaited there too.
const Badge = cs.create($module3, []);
it("awaitInTagChildSplice", async (t) => {
  await snapshotCase(
    t,
    "awaitInTagChildSplice",
    cs.create($module4, [Badge, await fetchGreeting()]),
  );
});
// A tag in a function the script writes, in a script that awaits: that
// function isn't async, so the tag's isn't awaited there.
it("awaitBesideMappedTag", async (t) => {
  await snapshotCase(
    t,
    "awaitBesideMappedTag",
    cs.create($module5, [await fetchGreeting(), Badge]),
  );
});
// A splice is evaluated on the host when its script is, whatever client code
// it's written inside, so an `await` in it is the host's `await` there too:
// inside a function the script writes, and inside a script nested in a splice.
it("awaitInClientArrowSplice", async (t) => {
  await snapshotCase(
    t,
    "awaitInClientArrowSplice",
    cs.create($module6, [await fetchGreeting()]),
  );
});
it("awaitInFunctionScriptSplice", async (t) => {
  await snapshotCase(
    t,
    "awaitInFunctionScriptSplice",
    cs.create($module7, [await fetchGreeting()]),
  );
});
it("awaitInCallbackSplice", async (t) => {
  await snapshotCase(
    t,
    "awaitInCallbackSplice",
    cs.create($module8, [await fetchGreeting()]),
  );
});
it("awaitInNestedScriptSplice", async (t) => {
  const nested = cs.create($module9, [
    cs.create($module10, [await fetchGreeting()]),
  ]);
  await snapshotCase(t, "awaitInNestedScriptSplice", nested);
});
// A script whose splices await nothing keeps its own value's type, a promise
// included, even in an async function: only an awaiting splice makes the
// script's function async.
export async function rows() {
  const response = cs.create($module11, []);
  return response;
}
