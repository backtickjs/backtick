import { jsx as _jsx } from "@backtickjs/jsx-solid/jsx-runtime";
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { build, supports } from "@backtickjs/bundler";
import { cs } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "12k3xabjb0ps3:8:13",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("acme-ui");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAOgB,MAAAA,OAAO,CAAC,SAAS,CAAC","names":["require"],"ignoreList":[],"sources":["bindings/library-versions.test.tsx"]}',
  params: [],
  dependencies: ["acme-ui"],
  scope: "module",
};
const $module_2 = {
  id: "12k3xabjb0ps3:9:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("acme-ui");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAQiB,MAAAA,OAAO,CAAC,SAAS,CAA0C","names":["require"],"ignoreList":[],"sources":["bindings/library-versions.test.tsx"]}',
  params: [],
  dependencies: ["acme-ui"],
  scope: "module",
};
const $module_3 = {
  id: "12k3xabjb0ps3:17:6",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Acme2 => (0, web_1.createComponent)($Acme2.Button, {\n    tone: "primary",\n    onClick: () => { },\n    children: "Save"\n}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAgBSA,QAAA,IACD,CAAAC,MAAA,IAAAC,yBAAA,EAACD,MAAM,CAACE,MAAM;IAACC,IAAI;IAAWC,OAAO,EAAEA,GAAA,KAAO,CAAC;IAAAC,QAAA;CAAA,CAE/B,EAFfN,QAAA,EAAM,CAGR","names":["$splice0","$Acme2","_$createComponent","Button","tone","onClick","children"],"ignoreList":[],"sources":["bindings/library-versions.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_4 = {
  id: "12k3xabjb0ps3:22:6",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Acme => (0, web_1.createComponent)($Acme.Button, {\n    variant: "primary",\n    onClick: () => { },\n    children: "Save"\n}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAqBSA,QAAA,IACD,CAAAC,KAAA,IAAAC,yBAAA,EAACD,KAAK,CAACE,MAAM;IAACC,OAAO;IAAWC,OAAO,EAAEA,GAAA,KAAO,CAAC;IAAAC,QAAA;CAAA,CAElC,EAFdN,QAAA,EAAK,CAGP","names":["$splice0","$Acme","_$createComponent","Button","variant","onClick","children"],"ignoreList":[],"sources":["bindings/library-versions.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const Acme = cs.create($module_1, []);
const Acme2 = cs.create($module_2, []);
// acme-ui 1 and 2, both installed, the second under an alias, as
// `"acme-ui-2": "npm:acme-ui@2"` installs it. Clients provide either as
// `acme-ui`, so both are required by that name, the second cast to its own
// version's types. The server draws each client the one it has.
function Save() {
  return supports("acme-ui", "^2.0.0")
    ? cs.create($module_3, [Acme2])
    : cs.create($module_4, [Acme]);
}
const solid = {
  "solid-js": "1.9.14",
  "solid-js/store": "1.9.14",
  "solid-js/web": "1.9.14",
};
async function bundleFor(input, acme) {
  const { code } = await build({
    input,
    modules: { ...solid, "acme-ui": acme },
  });
  return code;
}
describe("two installed versions of one package", () => {
  it("bundle each client the version it provides", async () => {
    const one = await bundleFor(_jsx(Save, {}), "1.0.0");
    assert.match(one, /require\("acme-ui"/);
    assert.match(one, /variant: "primary"/);
    const two = await bundleFor(_jsx(Save, {}), "2.1.0");
    assert.match(two, /require\("acme-ui"/);
    assert.match(two, /tone: "primary"/);
    assert.doesNotMatch(two, /acme-ui-2/);
  });
  it("draw what the client's own version draws", async () => {
    // The tests' client provides acme-ui 1.0.0: see `evaluate.ts`.
    render(await evaluate(() => _jsx(Save, {})));
    assert.equal(screen.getByRole("button").className, "primary");
    assert.ok(screen.getByText("Save"));
  });
});
