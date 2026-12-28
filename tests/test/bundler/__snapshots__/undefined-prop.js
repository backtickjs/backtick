import { jsx as _jsx } from "@backtickjs/jsx-solid/jsx-runtime";
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "1pk4min6k9toh:7:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAMiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["bundler/undefined-prop.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "1pk4min6k9toh:20:9",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<button>`);\nexports.default = ($splice0, $splice1) => () => (() => {\n    var _el$ = _tmpl$();\n    var _ref$ = $splice0();\n    typeof _ref$ === "function" && (0, web_3.use)(_ref$, _el$);\n    (0, web_2.insert)(_el$, $splice1);\n    return _el$;\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAmBY,CAAAA,QAAA,EAAAC,QAAA;IAAA,IAAAC,IAAA,GAAAC,MAAA;IAAA,IAAAC,KAAA,GAAmBJ,QAAA,EAAI;IAAA,OAAAI,KAAA,mBAAAC,aAAA,EAAAD,KAAA,EAAAF,IAAA;IAAAI,gBAAA,EAAAJ,IAAA,EAAGD,QAAA;IAAA,OAAAC,IAAA;AAAA,IAAgB","names":["$splice0","$splice1","_el$","_tmpl$","_ref$","_$use","_$insert"],"ignoreList":[],"sources":["bundler/undefined-prop.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_3 = {
  id: "1pk4min6k9toh:34:15",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => el => $splice0().onMount(() => el.focus());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAiCkBA,QAAA,IAACC,EAAE,IAAKD,QAAA,EAAM,CAACE,OAAO,CAAC,MAAMD,EAAE,CAACE,KAAK,EAAE,CAAC","names":["$splice0","el","onMount","focus"],"ignoreList":[],"sources":["bundler/undefined-prop.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const Solid = cs.create($module_1, []);
// A component forwarding an optional prop it wasn't given: `undefined` reaches
// the script, where the element takes it as JSX and TypeScript read an absent
// prop.
async function Pill({ label, ref }) {
  // A component, drawn where the element stands, as its ref acts on mount.
  return cs.create($module_2, [ref, label]);
}
describe("an undefined prop", () => {
  it("lets a component forward an optional prop it wasn't given", async () => {
    render(await evaluate(() => _jsx(Pill, { label: "plain" })));
    assert.ok(screen.getByRole("button", { name: "plain" }));
  });
  it("still reaches the element when it is given", async () => {
    render(
      await evaluate(() =>
        _jsx(Pill, { label: "focused", ref: cs.create($module_3, [Solid]) }),
      ),
    );
    assert.equal(document.activeElement, screen.getByRole("button"));
  });
});
