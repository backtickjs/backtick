import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { evaluate } from "../evaluate.ts";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "134xfoqbrsw8c:8:17",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js/web");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAOoB,MAAAA,OAAO,CAAC,cAAc,CAAC","names":["require"],"ignoreList":[],"sources":["page/render.test.tsx"]}',
  params: [],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_2 = {
  id: "134xfoqbrsw8c:12:24",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<p>`);\nexports.default = $splice0 => (() => {\n    var _el$ = _tmpl$();\n    (0, web_2.insert)(_el$, $splice0);\n    return _el$;\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBAW2BA,QAAA;IAAA,IAAAC,IAAA,GAAAC,MAAA;IAAAC,gBAAA,EAAAF,IAAA,EAAID,QAAA;IAAA,OAAAC,IAAA;AAAA,IAAU","names":["$splice0","_el$","_tmpl$","_$insert"],"ignoreList":[],"sources":["page/render.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_3 = {
  id: "134xfoqbrsw8c:26:4",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1, $splice2) => $splice0().render(() => $splice1(), document.getElementById($splice2()));\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAyBO,CAAAA,QAAA,EAAAC,QAAA,EAAAC,QAAA,KAAAF,QAAA,EAAS,CAACG,MAAM,CACjB,MAAMF,QAAA,EAAQ,EACdG,QAAQ,CAACC,cAAc,CAACH,QAAA,EAAG,CAAgB,CAC5C","names":["$splice0","$splice1","$splice2","render","document","getElementById"],"ignoreList":[],"sources":["page/render.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
const $module_4 = {
  id: "134xfoqbrsw8c:41:29",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<p>first`);\nexports.default = () => _tmpl$();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;kBAwCgC,MAAAA,MAAA,EAAY","names":["_tmpl$"],"ignoreList":[],"sources":["page/render.test.tsx"]}',
  params: [],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_5 = {
  id: "134xfoqbrsw8c:42:30",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<p>second`);\nexports.default = () => _tmpl$();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;kBAyCiC,MAAAA,MAAA,EAAa","names":["_tmpl$"],"ignoreList":[],"sources":["page/render.test.tsx"]}',
  params: [],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const SolidWeb = cs.create($module_1, []);
// Text a page's markup would end early on, were the bundle written into it.
const text = `& < > " ' </script> <!-- -->`;
const scriptCloseText = cs.create($module_2, [text]);
const drawn = [];
afterEach(() => drawn.splice(0).forEach((container) => container.remove()));
// A page as its server writes it: a container, and the client entry drawing
// into it, run as its module script would be.
async function draw(element) {
  const id = `app-${drawn.length}`;
  const container = document.createElement("div");
  container.id = id;
  document.body.append(container);
  drawn.push(container);
  await evaluate(cs.create($module_3, [SolidWeb, element, id]));
  return container;
}
describe("a page's client entry", () => {
  it("draws the text as written, where it names", async () => {
    const container = await draw(scriptCloseText);
    assert.equal(container.querySelector("p")?.textContent, text);
  });
  it("draws each bundle into its own container", async () => {
    const first = await draw(cs.create($module_4, []));
    const second = await draw(cs.create($module_5, []));
    assert.equal(first.textContent, "first");
    assert.equal(second.textContent, "second");
  });
});
describe("what each case compiles and bundles to", () => {
  it("scriptCloseText", async (t) => {
    await snapshotCase(t, "scriptCloseText", scriptCloseText);
  });
});
