import { it } from "node:test";
import { prelude } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "2qawkfxmpw0ix:5:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    For: require("solid-js").For\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAImB;IACRA,GAAA,EAAAC,OAAA,aAAAD;CAAA","names":["For","require"],"ignoreList":[],"sources":["jsx/large-data.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "2qawkfxmpw0ix:40:4",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nconst web_4 = require("solid-js/web");\nconst web_5 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div>`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<div><img alt><span></span><span></span><span>`), _tmpl$3 = /*#__PURE__*/ (0, web_1.template)(`<span>`);\nexports.default = ($prelude0, $splice1) => {\n    const { For } = $prelude0();\n    return (() => {\n        var _el$ = _tmpl$();\n        (0, web_4.insert)(_el$, (0, web_5.createComponent)(For, {\n            get each() {\n                return $splice1();\n            },\n            children: order => (() => {\n                var _el$2 = _tmpl$2(), _el$3 = _el$2.firstChild, _el$4 = _el$3.nextSibling, _el$5 = _el$4.nextSibling, _el$6 = _el$5.nextSibling;\n                (0, web_4.insert)(_el$4, () => order.customer.name);\n                (0, web_4.insert)(_el$5, () => order.customer.city);\n                (0, web_4.insert)(_el$2, (0, web_5.createComponent)(For, {\n                    get each() {\n                        return order.items;\n                    },\n                    children: item => (() => {\n                        var _el$7 = _tmpl$3();\n                        (0, web_4.insert)(_el$7, () => item.sku + " x" + item.qty);\n                        return _el$7;\n                    })()\n                }), _el$6);\n                (0, web_4.insert)(_el$6, () => "$" + order.total);\n                (0, web_3.effect)(() => (0, web_2.setAttribute)(_el$3, "src", "https://img.example.com/" + order.id + ".png"));\n                return _el$2;\n            })()\n        }));\n        return _el$;\n    })();\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;;;kBAuCO,CAAAA,SAAA,EAAAC,QAAA;;;;2DAEEC,GAAG;YAAA,IAACC,IAAIA;gBAAA,OAAEF,QAAA,EAAO;YAAA;YAAAG,QAAA,EACdC,KAAY;gBAAA,IAAAC,KAAA,GAAAC,OAAA,IAAAC,KAAA,GAAAF,KAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAC,WAAA,EAAAE,KAAA,GAAAD,KAAA,CAAAD,WAAA;gBAAAG,gBAAA,EAAAJ,KAAA,QAMHL,KAAK,CAACU,QAAQ,CAACC,IAAI;gBAAAF,gBAAA,EAAAF,KAAA,QACnBP,KAAK,CAACU,QAAQ,CAACE,IAAI;gBAAAH,gBAAA,EAAAR,KAAA,EAAAY,yBAAA,EACzBhB,GAAG;oBAAA,IAACC,IAAIA;wBAAA,OAAEE,KAAK,CAACc,KAAK;oBAAA;oBAAAf,QAAA,EAClBgB,IAAU;wBAAA,IAAAC,KAAA,GAAAC,OAAA;wBAAAR,gBAAA,EAAAO,KAAA,QAAYD,IAAI,CAACG,GAAG,GAAG,IAAI,GAAGH,IAAI,CAACI,GAAG;wBAAA,OAAAH,KAAA;oBAAA;iBAAQ,GAAAR,KAAA;gBAAAC,gBAAA,EAAAD,KAAA,QAErD,GAAG,GAAGR,KAAK,CAACoB,KAAK;gBAAAC,gBAAA,QAAAC,sBAAA,EAAAnB,KAAA,SARjB,0BAA0B,GAAGH,KAAK,CAACuB,EAAE,GAAG,MAAM;gBAAA,OAAAtB,KAAA;YAAA;SAUxD;QAAA,OAAAuB,IAAA;IAAA;CAGN","names":["$prelude0","$splice1","For","each","children","order","_el$2","_tmpl$2","_el$3","firstChild","_el$4","nextSibling","_el$5","_el$6","_$insert","customer","name","city","_$createComponent","items","item","_el$7","_tmpl$3","sku","qty","total","_$effect","_$setAttribute","id","_el$"],"ignoreList":[],"sources":["jsx/large-data.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const cs = prelude.cs;
const orders = Array.from({ length: 5 }, (_, i) => ({
  id: `ord-${1000 + i}`,
  customer: {
    name: `Customer ${i}`,
    city: i % 2 === 0 ? "Montréal" : "Toronto",
  },
  items: [
    { sku: `SKU-${i}-A`, qty: (i % 3) + 1 },
    { sku: `SKU-${i}-B`, qty: 1 },
  ],
  total: 45.23 + i,
}));
// The dataset ships once and the list expands on the client: one card
// template with holes for each order's fields (and a nested item list),
// mapped at runtime. The bundle carries the data plus a single card, not five
// expanded copies. The root View stays static; only its children map on the
// client.
it("largeData", async (t) => {
  await snapshotCase(
    t,
    "largeData",
    cs.create($module_2, [$prelude_1, orders]),
  );
});
