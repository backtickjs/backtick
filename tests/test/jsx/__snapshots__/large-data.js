import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "3s4aeg926e4vr:5:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAIiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["jsx/large-data.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "3s4aeg926e4vr:38:4",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nconst web_4 = require("solid-js/web");\nconst web_5 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div>`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<div><img alt><span></span><span></span><span>`), _tmpl$3 = /*#__PURE__*/ (0, web_1.template)(`<span>`);\nexports.default = ($splice0, $splice1, $splice2) => (() => {\n    var _el$ = _tmpl$();\n    (0, web_5.insert)(_el$, () => ($Solid => (0, web_4.createComponent)($Solid.For, {\n        get each() {\n            return $splice1();\n        },\n        children: order => (() => {\n            var _el$2 = _tmpl$2(), _el$3 = _el$2.firstChild, _el$4 = _el$3.nextSibling, _el$5 = _el$4.nextSibling, _el$6 = _el$5.nextSibling;\n            (0, web_5.insert)(_el$4, () => order.customer.name);\n            (0, web_5.insert)(_el$5, () => order.customer.city);\n            (0, web_5.insert)(_el$2, () => ($Solid => (0, web_4.createComponent)($Solid.For, {\n                get each() {\n                    return order.items;\n                },\n                children: item => (() => {\n                    var _el$7 = _tmpl$3();\n                    (0, web_5.insert)(_el$7, () => item.sku + " x" + item.qty);\n                    return _el$7;\n                })()\n            }))($splice2()), _el$6);\n            (0, web_5.insert)(_el$6, () => "$" + order.total);\n            (0, web_3.effect)(() => (0, web_2.setAttribute)(_el$3, "src", "https://img.example.com/" + order.id + ".png"));\n            return _el$2;\n        })()\n    }))($splice0()));\n    return _el$;\n})();\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;;;kBAqCO,CAAAA,QAAA,EAAAC,QAAA,EAAAC,QAAA;IAAA,IAAAC,IAAA,GAAAC,MAAA;IAAAC,gBAAA,EAAAF,IAAA,QAEC,CAAAG,MAAA,IAAAC,yBAAA,EAACD,MAAM,CAACE,GAAG;QAAA,IAACC,IAAIA;YAAA,OAAER,QAAA,EAAO;QAAA;QAAAS,QAAA,EACrBC,KAAY;YAAA,IAAAC,KAAA,GAAAC,OAAA,IAAAC,KAAA,GAAAF,KAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAC,WAAA,EAAAE,KAAA,GAAAD,KAAA,CAAAD,WAAA;YAAAZ,gBAAA,EAAAW,KAAA,QAMHL,KAAK,CAACS,QAAQ,CAACC,IAAI;YAAAhB,gBAAA,EAAAa,KAAA,QACnBP,KAAK,CAACS,QAAQ,CAACE,IAAI;YAAAjB,gBAAA,EAAAO,KAAA,QAC1B,CAAAN,MAAA,IAAAC,yBAAA,EAACD,MAAM,CAACE,GAAG;gBAAA,IAACC,IAAIA;oBAAA,OAAEE,KAAK,CAACY,KAAK;gBAAA;gBAAAb,QAAA,EACzBc,IAAU;oBAAA,IAAAC,KAAA,GAAAC,OAAA;oBAAArB,gBAAA,EAAAoB,KAAA,QAAYD,IAAI,CAACG,GAAG,GAAG,IAAI,GAAGH,IAAI,CAACI,GAAG;oBAAA,OAAAH,KAAA;gBAAA;aAAQ,CAC/C,EAFZvB,QAAA,EAAM,CAGP,EAAAiB,KAAA;YAAAd,gBAAA,EAAAc,KAAA,QAAO,GAAG,GAAGR,KAAK,CAACkB,KAAK;YAAAC,gBAAA,QAAAC,sBAAA,EAAAjB,KAAA,SARjB,0BAA0B,GAAGH,KAAK,CAACqB,EAAE,GAAG,MAAM;YAAA,OAAApB,KAAA;QAAA;KAUxD,CACU,EAfZZ,QAAA,EAAM,CAgBT;IAAA,OAAAG,IAAA;AAAA,IACD","names":["$splice0","$splice1","$splice2","_el$","_tmpl$","_$insert","$Solid","_$createComponent","For","each","children","order","_el$2","_tmpl$2","_el$3","firstChild","_el$4","nextSibling","_el$5","_el$6","customer","name","city","items","item","_el$7","_tmpl$3","sku","qty","total","_$effect","_$setAttribute","id"],"ignoreList":[],"sources":["jsx/large-data.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const Solid = cs.create($module_1, []);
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
    cs.create($module_2, [Solid, orders, Solid]),
  );
});
