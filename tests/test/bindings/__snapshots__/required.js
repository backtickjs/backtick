import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { build } from "@backtickjs/bundler";
import { cs, createRuntime } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "2h7ivik3w1vxf:8:13",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("acme-ui");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAOgB,MAAAA,OAAO,CAAC,SAAS,CAAC","names":["require"],"ignoreList":[],"sources":["bindings/required.test.tsx"]}',
  params: [],
  dependencies: ["acme-ui"],
  scope: "module",
};
const $module_2 = {
  id: "2h7ivik3w1vxf:9:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("react");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAQiB,MAAAA,OAAO,CAAC,OAAO,CAAC","names":["require"],"ignoreList":[],"sources":["bindings/required.test.tsx"]}',
  params: [],
  dependencies: ["react"],
  scope: "module",
};
const $module_3 = {
  id: "2h7ivik3w1vxf:11:13",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => dom => {\n    if (dom) {\n        return require("react-dom").version;\n    }\n    else {\n        return $splice0();\n    }\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAUgBA,QAAA,IAACC,GAAY;IAC3B,IAAIA,GAAG,EAAE;QACP,OAAOC,OAAO,CAAC,WAAW,CAAC,CAACC,OAAO;IACrC,CAAC;SAAM;QACL,OAAOH,QAAA,EAA+B;IACxC;AACF,CAAC","names":["$splice0","dom","require","version"],"ignoreList":[],"sources":["bindings/required.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["react-dom"],
  scope: "module",
};
const $module_4 = {
  id: "2h7ivik3w1vxf:15:13",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("react").version;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAcgB,MAAAA,OAAO,CAAC,OAAO,CAAC,CAACC,OAAO","names":["require","version"],"ignoreList":[],"sources":["bindings/required.test.tsx"]}',
  params: [],
  dependencies: ["react"],
  scope: "module",
};
const $module_5 = {
  id: "2h7ivik3w1vxf:24:10",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Acme => (0, web_1.createComponent)($Acme.Button, {\n    variant: "ghost",\n    onClick: () => { },\n    children: "Save"\n}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAuBaA,QAAA,IACD,CAAAC,KAAA,IAAAC,yBAAA,EAACD,KAAK,CAACE,MAAM;IAACC,OAAO;IAASC,OAAO,EAAEA,GAAA,KAAO,CAAC;IAAAC,QAAA;CAAA,CAEhC,EAFdN,QAAA,EAAK,CAGP","names":["$splice0","$Acme","_$createComponent","Button","variant","onClick","children"],"ignoreList":[],"sources":["bindings/required.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_6 = {
  id: "2h7ivik3w1vxf:57:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<p>Hello`);\nexports.default = () => _tmpl$();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;kBAwDwB,MAAAA,MAAA,EAAY","names":["_tmpl$"],"ignoreList":[],"sources":["bindings/required.test.tsx"]}',
  params: [],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_7 = {
  id: "2h7ivik3w1vxf:64:18",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => [$splice0(), () => require("react")];\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA+DqBA,QAAA,KAACA,QAAA,EAAK,EAAE,MAAMC,OAAO,CAAC,OAAO,CAAC,CAAC","names":["$splice0","require"],"ignoreList":[],"sources":["bindings/required.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["react"],
  scope: "function",
};
const Acme = cs.create($module_1, []);
const React = cs.create($module_2, []);
const pick = cs.create($module_3, [cs.create($module_4, [])]);
describe("a module a script requires", () => {
  it("is the app's", async () => {
    render(await evaluate(() => cs.create($module_5, [Acme])));
    assert.equal(screen.getByRole("button").className, "ghost");
  });
  it("is required where the script reaches it", async () => {
    const runtime = createRuntime({
      moduleMap: {
        react: { version: "react's" },
        "react-dom": { version: "react-dom's" },
      },
      installedPackages: { react: "1.0.0", "react-dom": "1.0.0" },
    });
    const { code } = await build({ input: pick, modules: runtime.modules });
    const run = runtime.exec(code);
    assert.equal(run(false), "react's");
    assert.equal(run(true), "react-dom's");
  });
  it("is refused where the app doesn't provide it, in a branch or not", async () => {
    await assert.rejects(
      build({ input: pick, modules: { react: "1.0.0" } }),
      /^UnsupportedModuleError: The bundle requires "react-dom", which isn't in the app's moduleMap/,
    );
  });
  it("is refused where Solid's compiler added it", async () => {
    await assert.rejects(
      build({
        input: cs.create($module_6, []),
        modules: { "solid-js": "1.9.14" },
      }),
      /^UnsupportedModuleError: The bundle requires "solid-js\/web", which isn't in the app's moduleMap/,
    );
  });
  it("is refused by the server's rule, asked once per module", async () => {
    const asked = [];
    const twice = cs.create($module_7, [pick]);
    const refusing = (reason) =>
      build({
        input: twice,
        modules: { react: "19.2.3", "react-dom": "19.2.3" },
        refuseModule: (module) => {
          asked.push(module);
          return reason;
        },
      });
    await refusing();
    assert.equal(asked.length, 2);
    assert.deepEqual(asked[0], { specifier: "react", version: "19.2.3" });
    await assert.rejects(
      refusing("a known flaw"),
      /^UnsupportedModuleError: The bundle requires "react@19.2.3", refused: a known flaw$/,
    );
  });
});
