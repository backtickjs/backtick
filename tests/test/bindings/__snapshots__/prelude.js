import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { build } from "@backtickjs/bundler";
import { prelude } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { evaluate } from "../evaluate.ts";
import { snapshotCase } from "../snapshotCase.ts";
import { reactVersion } from "./reactVersion.tsx";
const $module_1 = {
  id: "3kqy7t1hsvapc:11:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    createSignal: require("solid-js").createSignal,\n    Acme: require("acme-ui"),\n    Button: require("acme-ui").Button\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAUmB;IACRA,YAAA,EAAAC,OAAA,aAAAD,YAAA;IACGE,IAAA,EAAAD,OAAA;IACHE,MAAA,EAAAF,OAAA,YAAAE;CAAA","names":["createSignal","require","Acme","Button"],"ignoreList":[],"sources":["bindings/prelude.test.tsx"]}',
  params: [],
  dependencies: ["solid-js", "acme-ui"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "3kqy7t1hsvapc:20:16",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nexports.default = $prelude0 => {\n    const { createSignal, Button } = $prelude0();\n    return props => {\n        const [count, setCount] = createSignal(0);\n        return (0, web_1.createComponent)(Button, {\n            variant: "primary",\n            onClick: () => setCount(count() + 1),\n            get children() {\n                return [(0, web_2.memo)(() => props.children), " ", (0, web_2.memo)(() => count())];\n            }\n        });\n    };\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;kBAmBmBA,SAAA;;WAACC,KAAgC;QAClD,MAAM,CAACC,KAAK,EAAEC,QAAQ,CAAC,GAAGC,YAAY,CAAC,CAAC,CAAC;QACzC,OAAAC,yBAAA,EACGC,MAAM;YAACC,OAAO;YAAWC,OAAO,EAAEA,GAAA,GAAML,QAAQ,CAACD,KAAK,EAAE,GAAG,CAAC,CAAC;YAAA,IAAAO;gBAAA,QAAAC,cAAA,QAC3DT,KAAK,CAACQ,QAAQ,QAAAC,cAAA,QAAGR,KAAK,EAAE;YAAA;SAAA;IAG/B,CAAC;CAAA","names":["$prelude0","props","count","setCount","createSignal","_$createComponent","Button","variant","onClick","children","_$memo"],"ignoreList":[],"sources":["bindings/prelude.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_3 = {
  id: "3kqy7t1hsvapc:30:35",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Counter => (0, web_1.createComponent)($Counter, {\n    children: "Pressed"\n}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBA6BsCA,QAAA,KAAAC,QAAA,IAAAC,yBAAA,EAACD,QAAQ;IAAAE,QAAA;CAAA,CAAmB,EAA3BH,QAAA,EAAQ,CAAmB","names":["$splice0","$Counter","_$createComponent","children"],"ignoreList":[],"sources":["bindings/prelude.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_4 = {
  id: "3kqy7t1hsvapc:35:32",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = ($splice0, $splice1) => ($Counter => (0, web_1.createComponent)($Counter, {\n    get children() {\n        return $splice1();\n    }\n}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAkCmC,CAAAA,QAAA,EAAAC,QAAA,MAAAC,QAAA,IAAAC,yBAAA,EAACD,QAAQ;IAAA,IAAAE;QAAA,OAAEH,QAAA,EAAK;IAAA;CAAA,CAAY,EAA3BD,QAAA,EAAQ,CAAmB","names":["$splice0","$splice1","$Counter","_$createComponent","children"],"ignoreList":[],"sources":["bindings/prelude.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_5 = {
  id: "3kqy7t1hsvapc:44:6",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $splice0 => (createSignal => $splice0(createSignal))("own ");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA2CSA,QAAA,KAAEC,YAAoB,IAAKD,QAAA,CAAAC,YAAA,CAAwC,EACpE,MAAM,CACP","names":["$splice0","createSignal"],"ignoreList":[],"sources":["bindings/prelude.test.tsx"]}',
  params: [{ kind: "splice", bindings: ["createSignal$3kqy7t1hsvapc$3"] }],
  dependencies: [],
  scope: "function",
};
const $module_6 = {
  id: "3kqy7t1hsvapc:44:38",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($prelude0, $capture1) => {\n    const { Acme } = $prelude0();\n    return $capture1 + typeof Acme.Button;\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA2CyC,CAAAA,SAAA,EAAAC,SAAA;;WAAAA,SAAY,GAAG,OAAOC,IAAI,CAACC,MAAM;CAAA","names":["$prelude0","$capture1","Acme","Button"],"ignoreList":[],"sources":["bindings/prelude.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "capture", key: "createSignal$3kqy7t1hsvapc$3" },
  ],
  dependencies: [],
  scope: "function",
};
const $module_7 = {
  id: "3kqy7t1hsvapc:53:18",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($prelude0, $splice1) => {\n    const { Button } = $prelude0();\n    return [typeof Button, $splice1()];\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAoDqB,CAAAA,SAAA,EAAAC,QAAA;;WAAA,CAAC,OAAOC,MAAM,EAAED,QAAA,EAAa,CAAC;CAAA","names":["$prelude0","$splice1","Button"],"ignoreList":[],"sources":["bindings/prelude.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
const $module_8 = {
  id: "3kqy7t1hsvapc:73:25",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => 1;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAwE4B,OAAC","names":[],"ignoreList":[],"sources":["bindings/prelude.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "function",
};
const $module_9 = {
  id: "3kqy7t1hsvapc:75:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { Acme } = $prelude0();\n    return Acme;\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA0EwBA,SAAA;;WAAAC,IAAI;CAAA","names":["$prelude0","Acme"],"ignoreList":[],"sources":["bindings/prelude.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const cs = prelude.cs;
// The host's, which a script reads as `$Acme`.
const Acme = "Saved";
const Counter = cs.create($module_2, [$prelude_1]);
it("prelude", async (t) => {
  await snapshotCase(t, "prelude", cs.create($module_3, [Counter]));
});
describe("a file's prelude", () => {
  it("gives its scripts the app's packages", async () => {
    render(await evaluate(() => cs.create($module_4, [Counter, Acme])));
    const button = screen.getByRole("button");
    assert.equal(button.className, "primary");
    await userEvent.click(button);
    assert.equal(button.textContent, "Saved 1");
  });
  it("gives way to a script's own names, in a nested one too", async () => {
    const value = await evaluate(
      cs.create($module_5, [cs.create($module_6, [$prelude_1])]),
    );
    assert.equal(value, "own function");
  });
  it("is its own file's, in a bundle of several", async () => {
    const modules = { "acme-ui": "1.0.0", "solid-js": "1.9.14" };
    const input = cs.create($module_7, [$prelude_1, reactVersion]);
    const { code } = await build({
      input,
      modules: { ...modules, react: "19.0.0" },
    });
    const module = { exports: undefined };
    new Function("module", "exports", "require", code)(
      module,
      module.exports,
      (name) =>
        name === "react" ? { version: "19.0.0" } : { Button: () => null },
    );
    assert.deepEqual(module.exports, ["function", "19.0.0"]);
    await assert.rejects(
      build({ input, modules }),
      /^UnsupportedModuleError: The bundle requires "react"/,
    );
  });
  it("is needed only where a script reads it", async () => {
    await build({ input: cs.create($module_8, []), modules: {} });
    await assert.rejects(
      build({ input: cs.create($module_9, [$prelude_1]), modules: {} }),
      /^UnsupportedModuleError: The bundle requires "solid-js"/,
    );
  });
});
