import { jsx as _jsx } from "@backtickjs/jsx-solid/jsx-runtime";
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
import { namespaced } from "./dom.ts";
import { evaluate } from "../evaluate.ts";
import { render } from "@solidjs/testing-library";
const $module_1 = {
  id: "2oo6sr5lzrxyf:9:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    For: require("solid-js").For\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAQmB;IACRA,GAAA,EAAAC,OAAA,aAAAD;CAAA","names":["For","require"],"ignoreList":[],"sources":["render/svg-namespace.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "2oo6sr5lzrxyf:20:9",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<svg><circle cx=5 cy=5 r=4 fill=none stroke=currentColor></svg>`, false, true, false);\nexports.default = () => _tmpl$();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;kBAmBY,MAAAA,MAAA,EAAgE","names":["_tmpl$"],"ignoreList":[],"sources":["render/svg-namespace.test.tsx"]}',
  params: [],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_3 = {
  id: "2oo6sr5lzrxyf:23:21",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nconst web_4 = require("solid-js/web");\nconst web_5 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<svg><circle cy=5 r=2><title></svg>`, false, true, false), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<div><a href=/shapes>shapes</a><svg viewBox="0 0 30 10"width=120><foreignObject x=0 y=0 width=10 height=10><p>html again`);\nexports.default = ($prelude0, $splice1) => {\n    const { For } = $prelude0();\n    return () => {\n        const Dot = props => (() => {\n            var _el$ = _tmpl$(), _el$2 = _el$.firstChild;\n            (0, web_5.insert)(_el$2, () => "dot " + props.x);\n            (0, web_4.effect)(() => (0, web_3.setAttribute)(_el$, "cx", props.x));\n            return _el$;\n        })();\n        return (() => {\n            var _el$3 = _tmpl$2(), _el$4 = _el$3.firstChild, _el$5 = _el$4.nextSibling, _el$6 = _el$5.firstChild;\n            (0, web_5.insert)(_el$5, $splice1, _el$6);\n            (0, web_5.insert)(_el$5, (0, web_2.createComponent)(For, {\n                each: [10, 20],\n                children: x => (0, web_2.createComponent)(Dot, {\n                    x: x\n                })\n            }), _el$6);\n            return _el$3;\n        })();\n    };\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;;;kBAsBwB,CAAAA,SAAA,EAAAC,QAAA;;WAAA;QACtB,MAAMC,GAAG,GAAIC,KAAoB;YAAA,IAAAC,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA;YAAAC,gBAAA,EAAAF,KAAA,QAErB,MAAM,GAAGH,KAAK,CAACM,CAAC;YAAAC,gBAAA,QAAAC,sBAAA,EAAAP,IAAA,QADdD,KAAK,CAACM,CAAC;YAAA,OAAAL,IAAA;QAAA,IAGpB;QAED;YAAA,IAAAQ,KAAA,GAAAC,OAAA,IAAAC,KAAA,GAAAF,KAAA,CAAAL,UAAA,EAAAQ,KAAA,GAAAD,KAAA,CAAAE,WAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAR,UAAA;YAAAC,gBAAA,EAAAO,KAAA,EAIOd,QAAA,EAAAgB,KAAA;YAAAT,gBAAA,EAAAO,KAAA,EAAAG,yBAAA,EACAC,GAAG;gBAACC,IAAI,EAAE,CAAC,EAAE,EAAE,EAAE,CAAC;gBAAAC,QAAA,EAAIZ,CAAS,IAAAS,yBAAA,EAAMhB,GAAG;oBAACO,CAAC,EAAEA;iBAAC;aAAI,GAAAQ,KAAA;YAAA,OAAAL,KAAA;QAAA;IAO1D,CAAC;CAAA","names":["$prelude0","$splice1","Dot","props","_el$","_tmpl$","_el$2","firstChild","_$insert","x","_$effect","_$setAttribute","_el$3","_tmpl$2","_el$4","_el$5","nextSibling","_el$6","_$createComponent","For","each","children"],"ignoreList":[],"sources":["render/svg-namespace.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_4 = {
  id: "2oo6sr5lzrxyf:45:40",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($SvgNamespace => (0, web_1.createComponent)($SvgNamespace, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBA4C2CA,QAAA,KAAAC,aAAA,IAAAC,yBAAA,EAACD,aAAa,KAAG,EAAhBD,QAAA,EAAa,CAAG","names":["$splice0","$SvgNamespace","_$createComponent"],"ignoreList":[],"sources":["render/svg-namespace.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_5 = {
  id: "2oo6sr5lzrxyf:50:54",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($SvgNamespace => (0, web_1.createComponent)($SvgNamespace, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAiDyDA,QAAA,KAAAC,aAAA,IAAAC,yBAAA,EAACD,aAAa,KAAG,EAAhBD,QAAA,EAAa,CAAG","names":["$splice0","$SvgNamespace","_$createComponent"],"ignoreList":[],"sources":["render/svg-namespace.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const cs = prelude.cs;
// SVG written the way it is pasted: no tag says which language it is from.
// Where an element is drawn does — inside an `svg` it is SVG's, and a
// `foreignObject` holds HTML again — so a circle a host component or a function
// the script holds draws is SVG's once it stands inside the `svg`, and a
// `title` or an `a`, whose names both languages use, is whichever one encloses
// it.
async function Ring() {
  return cs.create($module_2, []);
}
const SvgNamespace = cs.create($module_3, [$prelude_1, _jsx(Ring, {})]);
it("svgNamespace", async (t) => {
  await snapshotCase(t, "svgNamespace", cs.create($module_4, [SvgNamespace]));
});
describe("an element's namespace", () => {
  it("is where the element is drawn", async () => {
    const { container } = render(
      await evaluate(() => cs.create($module_5, [SvgNamespace])),
    );
    // Sorted: a list builds its rows after the elements beside it, and the
    // order they are made in is not the claim.
    assert.deepEqual(namespaced(container).sort(), [
      "a",
      "div",
      "p",
      "svg:circle",
      "svg:circle",
      "svg:circle",
      "svg:foreignObject",
      "svg:svg",
      "svg:title",
      "svg:title",
    ]);
  });
});
