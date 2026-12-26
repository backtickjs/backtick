import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { build } from "@backtickjs/bundler";
import { cs, createRuntime } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { evaluate } from "../evaluate.ts";
const $module0 = {
  id: "vu33qar97sdk:8:13",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("acme-ui");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAOgB,MAAAA,OAAO,CAAC,SAAS,CAAC","names":["require"],"ignoreList":[],"sources":["bindings/required.test.tsx"]}',
  params: [],
  scope: "module",
};
const $module1 = {
  id: "vu33qar97sdk:9:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("react");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAQiB,MAAAA,OAAO,CAAC,OAAO,CAAC","names":["require"],"ignoreList":[],"sources":["bindings/required.test.tsx"]}',
  params: [],
  scope: "module",
};
const $module2 = {
  id: "vu33qar97sdk:11:13",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => dom => {\n    if (dom) {\n        return require("react-dom").version;\n    }\n    else {\n        return $splice0();\n    }\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAUgBA,QAAA,IAACC,GAAY;IAC3B,IAAIA,GAAG,EAAE;QACP,OAAOC,OAAO,CAAC,WAAW,CAAC,CAACC,OAAO;IACrC,CAAC;SAAM;QACL,OAAOH,QAAA,EAA+B;IACxC;AACF,CAAC","names":["$splice0","dom","require","version"],"ignoreList":[],"sources":["bindings/required.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  scope: "module",
};
const $module3 = {
  id: "vu33qar97sdk:15:13",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("react").version;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAcgB,MAAAA,OAAO,CAAC,OAAO,CAAC,CAACC,OAAO","names":["require","version"],"ignoreList":[],"sources":["bindings/required.test.tsx"]}',
  params: [],
  scope: "module",
};
const $module4 = {
  id: "vu33qar97sdk:24:10",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Acme => (0, web_1.createComponent)($Acme.Button, {\n    variant: "ghost",\n    onClick: () => { },\n    children: "Save"\n}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAuBaA,QAAA,IACD,CAAAC,KAAA,IAAAC,yBAAA,EAACD,KAAK,CAACE,MAAM;IAACC,OAAO;IAASC,OAAO,EAAEA,GAAA,KAAO,CAAC;IAAAC,QAAA;CAAA,CAEhC,EAFdN,QAAA,EAAK,CAGP","names":["$splice0","$Acme","_$createComponent","Button","variant","onClick","children"],"ignoreList":[],"sources":["bindings/required.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  scope: "function",
};
const $module5 = {
  id: "vu33qar97sdk:49:22",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($splice0, $splice1) => () => {\n    const require = name => ({\n        version: "the script\'s"\n    });\n    return [require("x").version, $splice0(require), $splice1(require)];\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAgDyB,CAAAA,QAAA,EAAAC,QAAA;IACnB,MAAMC,OAAO,GAAIC,IAAY,KAAM;QAAEC,OAAO,EAAE;KAAgB,CAAC;IAC/D,OAAO,CACLF,OAAO,CAAC,GAAG,CAAC,CAACE,OAAO,EACpBJ,QAAA,CAAAE,OAAA,CAA2B,EAC3BD,QAAA,CAAAC,OAAA,CAAqB,CACtB;AACH,CAAC","names":["$splice0","$splice1","require","name","version"],"ignoreList":[],"sources":["bindings/required.test.tsx"]}',
  params: [
    { kind: "splice", bindings: ["require$vu33qar97sdk$1"] },
    { kind: "splice", bindings: ["require$vu33qar97sdk$1"] },
  ],
  scope: "function",
};
const $module6 = {
  id: "vu33qar97sdk:53:10",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $capture0 => $capture0("y").version;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAoDaA,SAAA,IAAAA,SAAO,CAAC,GAAG,CAAC,CAACC,OAAO","names":["$capture0","version"],"ignoreList":[],"sources":["bindings/required.test.tsx"]}',
  params: [{ kind: "capture", key: "require$vu33qar97sdk$1" }],
  scope: "function",
};
const $module7 = {
  id: "vu33qar97sdk:54:10",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => $splice0().version;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAqDaA,QAAA,IAAAA,QAAA,EAAM,CAACC,OAAO","names":["$splice0","version"],"ignoreList":[],"sources":["bindings/required.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  scope: "function",
};
const Acme = cs.create($module0, []);
const React = cs.create($module1, []);
const pick = cs.create($module2, [cs.create($module3, [])]);
describe("a module a script requires", () => {
  it("is the app's", async () => {
    render(await evaluate(() => cs.create($module4, [Acme])));
    assert.equal(screen.getByRole("button").className, "ghost");
  });
  it("is required where the script reaches it", async () => {
    const runtime = createRuntime({
      moduleMap: { react: { version: "here" } },
      installedPackages: { react: "1.0.0" },
    });
    const { code } = await build({ input: pick, modules: runtime.modules });
    const run = runtime.exec(code);
    assert.equal(run(false), "here");
    assert.throws(
      () => run(true),
      /requires "react-dom", which isn't in the moduleMap/,
    );
  });
  it("is a script's own `require` where it declares one", async () => {
    const shadowing = cs.create($module5, [
      cs.create($module6, []),
      cs.create($module7, [React]),
    ]);
    const runtime = createRuntime({
      moduleMap: { react: { version: "the app's" } },
      installedPackages: { react: "1.0.0" },
    });
    const { code } = await build({
      input: shadowing,
      modules: runtime.modules,
    });
    assert.deepEqual(runtime.exec(code)(), [
      "the script's",
      "the script's",
      "the app's",
    ]);
  });
});
