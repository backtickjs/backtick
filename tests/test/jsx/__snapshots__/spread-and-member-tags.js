import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cs } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { evaluate } from "../evaluate.ts";
const $module0 = {
  id: "3etazg9lah9o6:9:15",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<span>styled`);\nexports.default = () => () => {\n    const rest = {\n        title: "spread",\n        "data-kind": "span"\n    };\n    return (() => {\n        var _el$ = _tmpl$();\n        (0, web_2.spread)(_el$, rest, false, true);\n        return _el$;\n    })();\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;kBAQkB;IAChB,MAAMA,IAAI,GAAG;QAAEC,KAAK,EAAE,QAAQ;QAAE,WAAW,EAAE;KAAQ;IACrD;QAAA,IAAAC,IAAA,GAAAC,MAAA;QAAAC,gBAAA,EAAAF,IAAA,EAAiBF,IAAI;QAAA,OAAAE,IAAA;IAAA;AACvB,CAAC","names":["rest","title","_el$","_tmpl$","_$spread"],"ignoreList":[],"sources":["jsx/spread-and-member-tags.test.tsx"]}',
  dependencies: ["solid-js/web"],
  params: [],
  kind: "function",
  scope: "module",
};
const $module1 = {
  id: "3etazg9lah9o6:14:18",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<small>`);\nexports.default = () => () => {\n    const Text = {\n        Small: props => (() => {\n            var _el$ = _tmpl$();\n            (0, web_3.insert)(_el$, () => props.children);\n            return _el$;\n        })()\n    };\n    return (0, web_2.createComponent)(Text.Small, {\n        children: "fine print"\n    });\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;kBAaqB;IACnB,MAAMA,IAAI,GAAG;QACXC,KAAK,EAAGC,KAA2B;YAAA,IAAAC,IAAA,GAAAC,MAAA;YAAAC,gBAAA,EAAAF,IAAA,QAAaD,KAAK,CAACI,QAAQ;YAAA,OAAAH,IAAA;QAAA;KAC/D;IACD,OAAAI,yBAAA,EAAQP,IAAI,CAACC,KAAK;QAAAK,QAAA;KAAA;AACpB,CAAC","names":["Text","Small","props","_el$","_tmpl$","_$insert","children","_$createComponent"],"ignoreList":[],"sources":["jsx/spread-and-member-tags.test.tsx"]}',
  dependencies: ["solid-js/web"],
  params: [],
  kind: "function",
  scope: "module",
};
const $module2 = {
  id: "3etazg9lah9o6:23:32",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Spread => (0, web_1.createComponent)($Spread, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAsBmCA,QAAA,KAAAC,OAAA,IAAAC,yBAAA,EAACD,OAAO,KAAG,EAAVD,QAAA,EAAO,CAAG","names":["$splice0","$Spread","_$createComponent"],"ignoreList":[],"sources":["jsx/spread-and-member-tags.test.tsx"]}',
  dependencies: ["solid-js/web"],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
const $module3 = {
  id: "3etazg9lah9o6:30:32",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($FinePrint => (0, web_1.createComponent)($FinePrint, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBA6BmCA,QAAA,KAAAC,UAAA,IAAAC,yBAAA,EAACD,UAAU,KAAG,EAAbD,QAAA,EAAU,CAAG","names":["$splice0","$FinePrint","_$createComponent"],"ignoreList":[],"sources":["jsx/spread-and-member-tags.test.tsx"]}',
  dependencies: ["solid-js/web"],
  params: [{ kind: "splice", bindings: [] }],
  kind: "expression",
  scope: "function",
};
// JSX a script writes as Solid code: attributes spread onto an element, and a
// tag naming a component its own object holds.
const Spread = cs.create($module0, []);
const FinePrint = cs.create($module1, []);
describe("JSX in a script", () => {
  it("spreads attributes onto an element", async () => {
    render(await evaluate(() => cs.create($module2, [Spread])));
    const span = screen.getByText("styled");
    assert.equal(span.getAttribute("title"), "spread");
    assert.equal(span.getAttribute("data-kind"), "span");
  });
  it("draws a component a member tag names", async () => {
    render(await evaluate(() => cs.create($module3, [FinePrint])));
    assert.equal(screen.getByText("fine print").tagName, "SMALL");
  });
});
