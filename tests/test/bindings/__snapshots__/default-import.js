import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { describe, it } from "node:test";
import { build } from "@backtickjs/bundler";
import { createRuntime, prelude } from "@backtickjs/core";
import { reactVersions } from "./reactVersions.tsx";
const $module_1 = {
  id: "36rubm8xmnrqz:11:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    Slider: require("acme-ui/slider").default ?? require("acme-ui/slider"),\n    Named: require("acme-ui/slider").default ?? require("acme-ui/slider"),\n    Package: require("acme-ui/slider")\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAUmB;IACVA,MAAA,EAAAC,OAAA,mBAAAC,OAAA,IAAAD,OAAA;IACaE,KAAA,EAAAF,OAAA,mBAAAC,OAAA,IAAAD,OAAA;IACRG,OAAA,EAAAH,OAAA;CAAA","names":["Slider","require","default","Named","Package"],"ignoreList":[],"sources":["bindings/default-import.test.tsx"]}',
  params: [],
  dependencies: ["acme-ui/slider"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "36rubm8xmnrqz:33:27",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { Slider } = $prelude0();\n    return new Slider(3).value + Slider.max;\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAgC8BA,SAAA;;WAAA,IAAIC,MAAM,CAAC,CAAC,CAAC,CAACC,KAAK,GAAGD,MAAM,CAACE,GAAG;CAAA","names":["$prelude0","Slider","value","max"],"ignoreList":[],"sources":["bindings/default-import.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_3 = {
  id: "36rubm8xmnrqz:34:27",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { Named } = $prelude0();\n    return new Named(4).value;\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAiC8BA,SAAA;;WAAA,IAAIC,KAAK,CAAC,CAAC,CAAC,CAACC,KAAK;CAAA","names":["$prelude0","Named","value"],"ignoreList":[],"sources":["bindings/default-import.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_4 = {
  id: "36rubm8xmnrqz:35:27",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { Package } = $prelude0();\n    return new Package.default(5).value;\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAkC8BA,SAAA;;WAAA,IAAIC,OAAO,CAACC,OAAO,CAAC,CAAC,CAAC,CAACC,KAAK;CAAA","names":["$prelude0","Package","default","value"],"ignoreList":[],"sources":["bindings/default-import.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_5 = {
  id: "36rubm8xmnrqz:39:28",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { Slider } = $prelude0();\n    return ((slider, same) => {\n        const three = slider.value;\n        const refs = {\n            slider: same,\n            props: {\n                value: three\n            }\n        };\n        return refs.props.value + Number(refs.slider === same);\n    })(new Slider(3), new Slider(3));\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAsC+BA,SAAA;;WAAA,CAAC,CAACC,MAAiB,EAAEC,IAAa;QAC3D,MAAMC,KAAK,GAAMF,MAAM,CAACG,KAAK;QAC7B,MAAMC,IAAI,GAA0D;YAClEJ,MAAM,EAAEC,IAAI;YACZI,KAAK,EAAE;gBAAEF,KAAK,EAAED;aAAK;SACtB;QACD,OAAOE,IAAI,CAACC,KAAK,CAACF,KAAK,GAAGG,MAAM,CAACF,IAAI,CAACJ,MAAM,KAAKC,IAAI,CAAC;IACxD,CAAC,EAAE,IAAIM,MAAM,CAAC,CAAC,CAAC,EAAE,IAAIA,MAAM,CAAC,CAAC,CAAC,CAAC;CAAA","names":["$prelude0","slider","same","three","value","refs","props","Number","Slider"],"ignoreList":[],"sources":["bindings/default-import.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_6 = {
  id: "36rubm8xmnrqz:51:28",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = $prelude0 => {\n    const { Slider } = $prelude0();\n    return (() => {\n        class Doubled extends Slider {\n            double = () => this.value * 2;\n        }\n        return new Doubled(2).double();\n    })();\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAkD+BA,SAAA;;WAAA,CAAC;QAC1B,MAAMC,OAAQ,SAAQC,MAAM;YAC1BC,MAAM,GAAGA,GAAA,GAAM,IAAI,CAACC,KAAK,GAAG,CAAC;;QAE/B,OAAO,IAAIH,OAAO,CAAC,CAAC,CAAC,CAACE,MAAM,EAAE;IAChC,CAAC,GAAG;CAAA","names":["$prelude0","Doubled","Slider","double","value"],"ignoreList":[],"sources":["bindings/default-import.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
// A CommonJS package's default export is its `default` to a client, where Node
// reads all of `module.exports`: typed as the client gets it, however it's
// imported.
const cs = prelude.cs;
const modules = { "acme-ui/slider": "1.0.0" };
async function run(input) {
  const { code } = await build({ input, modules });
  return createRuntime({
    // as an app's bundler gives it
    moduleMap: {
      "acme-ui/slider": createRequire(import.meta.url)("acme-ui/slider"),
    },
    installedPackages: { "acme-ui": "1.0.0" },
  }).exec(code);
}
describe("a default import in a prelude", () => {
  it("is the package's default export", async () => {
    assert.equal(await run(cs.create($module_2, [$prelude_1])), 13);
    assert.equal(await run(cs.create($module_3, [$prelude_1])), 4);
    assert.equal(await run(cs.create($module_4, [$prelude_1])), 5);
  });
  it("is a type where it's a class, with its type arguments", async () => {
    const value = await run(cs.create($module_5, [$prelude_1]));
    assert.equal(value, 4);
  });
  it("can be extended by a class", async () => {
    const value = await run(cs.create($module_6, [$prelude_1]));
    assert.equal(value, 4);
  });
});
describe("a default import of a package without one", () => {
  it("is the package, however the app's module map has it", async () => {
    const { code } = await build({
      input: reactVersions,
      modules: { react: "19.2.3" },
    });
    const react = createRequire(import.meta.url)("react");
    for (const module of [
      react, // `require("react")`
      { ...react, default: react }, // `import * as React`, as Metro has it
    ]) {
      const runtime = createRuntime({
        moduleMap: { react: module },
        installedPackages: { react: "19.2.3" },
      });
      assert.deepEqual(runtime.exec(code), [react.version, react.version]);
    }
  });
});
