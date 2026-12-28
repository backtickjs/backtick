import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { prelude } from "@backtickjs/core";
import { userEvent } from "@testing-library/user-event";
import { snapshotCase } from "../snapshotCase.ts";
import { children, drawn, text } from "./dom.ts";
const $module_1 = {
  id: "1500cz2qq161w:8:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    For: require("solid-js").For,\n    createSignal: require("solid-js").createSignal\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAOmB;IACRA,GAAA,EAAAC,OAAA,aAAAD,GAAA;IAAKE,YAAA,EAAAD,OAAA,aAAAC;CAAA","names":["For","require","createSignal"],"ignoreList":[],"sources":["state/keyed-rows.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "1500cz2qq161w:15:22",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nconst web_4 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<div><span>swap</span><span>drop</span><div>`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<span>`);\nexports.default = $prelude0 => {\n    const { createSignal, For } = $prelude0();\n    return () => {\n        const [ids, setIds] = createSignal([1, 2, 3]);\n        const swap = () => {\n            const held = ids();\n            setIds(held.with(0, held[2]).with(2, held[0]));\n        };\n        const drop = () => {\n            setIds(ids().filter(id => id !== 2));\n        };\n        return (() => {\n            var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling, _el$4 = _el$3.nextSibling;\n            _el$2.$$click = swap;\n            _el$3.$$click = drop;\n            (0, web_3.insert)(_el$4, (0, web_4.createComponent)(For, {\n                get each() {\n                    return ids();\n                },\n                children: id => (() => {\n                    var _el$5 = _tmpl$2();\n                    (0, web_3.insert)(_el$5, "row " + id);\n                    return _el$5;\n                })()\n            }));\n            return _el$;\n        })();\n    };\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;;kBAcyBA,SAAA;;WAAA;QACvB,MAAM,CAACC,GAAG,EAAEC,MAAM,CAAC,GAAGC,YAAY,CAAW,CAAC,CAAC,EAAE,CAAC,EAAE,CAAC,CAAC,CAAC;QACvD,MAAMC,IAAI,GAAGA,GAAA;YACX,MAAMC,IAAI,GAAGJ,GAAG,EAAE;YAClBC,MAAM,CAACG,IAAI,CAACC,IAAI,CAAC,CAAC,EAAED,IAAI,CAAC,CAAC,CAAC,CAAC,CAACC,IAAI,CAAC,CAAC,EAAED,IAAI,CAAC,CAAC,CAAC,CAAC,CAAC;QAChD,CAAC;QACD,MAAME,IAAI,GAAGA,GAAA;YACXL,MAAM,CAACD,GAAG,EAAE,CAACO,MAAM,CAAEC,EAAE,IAAKA,EAAE,KAAK,CAAC,CAAC,CAAC;QACxC,CAAC;QACD;YAAA,IAAAC,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAG,WAAA,EAAAC,KAAA,GAAAF,KAAA,CAAAC,WAAA;YAAAH,KAAA,CAAAK,OAAA,GAEmBb,IAAI;YAAAU,KAAA,CAAAG,OAAA,GACJV,IAAI;YAAAW,gBAAA,EAAAF,KAAA,EAAAG,yBAAA,EAEhBC,GAAG;gBAAA,IAACC,IAAIA;oBAAA,OAAEpB,GAAG,EAAE;gBAAA;gBAAAqB,QAAA,EAAIb,EAAU;oBAAA,IAAAc,KAAA,GAAAC,OAAA;oBAAAN,gBAAA,EAAAK,KAAA,EAAY,MAAM,GAAGd,EAAE;oBAAA,OAAAc,KAAA;gBAAA;aAAQ;YAAA,OAAAb,IAAA;QAAA;IAIrE,CAAC;CAAA;AAAAe,wBAAA","names":["$prelude0","ids","setIds","createSignal","swap","held","with","drop","filter","id","_el$","_tmpl$","_el$2","firstChild","_el$3","nextSibling","_el$4","$$click","_$insert","_$createComponent","For","each","children","_el$5","_tmpl$2","_$delegateEvents"],"ignoreList":[],"sources":["state/keyed-rows.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_3 = {
  id: "1500cz2qq161w:42:29",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($SwappableRows => (0, web_1.createComponent)($SwappableRows, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAyCgCA,QAAA,KAAAC,cAAA,IAAAC,yBAAA,EAACD,cAAc,KAAG,EAAjBD,QAAA,EAAc,CAAG","names":["$splice0","$SwappableRows","_$createComponent"],"ignoreList":[],"sources":["state/keyed-rows.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_4 = {
  id: "1500cz2qq161w:55:29",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($SwappableRows => (0, web_1.createComponent)($SwappableRows, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAsDgCA,QAAA,KAAAC,cAAA,IAAAC,yBAAA,EAACD,cAAc,KAAG,EAAjBD,QAAA,EAAc,CAAG","names":["$splice0","$SwappableRows","_$createComponent"],"ignoreList":[],"sources":["state/keyed-rows.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_5 = {
  id: "1500cz2qq161w:67:41",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($SwappableRows => (0, web_1.createComponent)($SwappableRows, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAkE4CA,QAAA,KAAAC,cAAA,IAAAC,yBAAA,EAACD,cAAc,KAAG,EAAjBD,QAAA,EAAc,CAAG","names":["$splice0","$SwappableRows","_$createComponent"],"ignoreList":[],"sources":["state/keyed-rows.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const cs = prelude.cs;
// A keyed list driven by a signal. Every write hands back a new array of new
// rows, so nothing about the list is the object it was — the keys are the only
// thing saying which row is which.
const SwappableRows = cs.create($module_2, [$prelude_1]);
describe("local state", () => {
  // A list is declared, so the client walks the array itself and a member is
  // named by its own identity. What that has to buy is node identity: a row
  // that moved is the node it was, and a row that went took its own node with
  // it — neither is anything a snapshot of the drawn markup can see, so both
  // are asserted on the nodes these hold across the write.
  it("a reordered list moves the rows it already built", async () => {
    const view = await drawn(cs.create($module_3, [SwappableRows]));
    const [swap, , list] = children(view);
    assert.ok(swap !== undefined && list !== undefined);
    assert.deepEqual([...list.children].map(text), ["row 1", "row 2", "row 3"]);
    const [first, , third] = [...list.children];
    await userEvent.click(swap);
    assert.deepEqual([...list.children].map(text), ["row 3", "row 2", "row 1"]);
    // The two that swapped are the nodes they were, at each other's places.
    assert.equal([...list.children][0], third);
    assert.equal([...list.children][2], first);
  });
  it("a list a row was dropped from draws the rest", async () => {
    const view = await drawn(cs.create($module_4, [SwappableRows]));
    const [, drop, list] = children(view);
    assert.ok(drop !== undefined && list !== undefined);
    const [first, , third] = [...list.children];
    await userEvent.click(drop);
    assert.deepEqual([...list.children].map(text), ["row 1", "row 3"]);
    // Only the row that went was touched; the rest kept their nodes.
    assert.deepEqual([...list.children], [first, third]);
  });
});
it("SwappableRows", async (t) => {
  await snapshotCase(t, "SwappableRows", cs.create($module_5, [SwappableRows]));
});
