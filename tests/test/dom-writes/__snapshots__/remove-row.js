import assert from "node:assert/strict";
import { it } from "node:test";
import { prelude } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { watchWrites } from "./writes.ts";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "3gl8l1m3tius9:9:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    For: require("solid-js").For,\n    createSignal: require("solid-js").createSignal\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAQmB;IACRA,GAAA,EAAAC,OAAA,aAAAD,GAAA;IAAKE,YAAA,EAAAD,OAAA,aAAAC;CAAA","names":["For","require","createSignal"],"ignoreList":[],"sources":["dom-writes/remove-row.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "3gl8l1m3tius9:16:22",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nconst web_4 = require("solid-js/web");\nconst web_5 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<table><tbody>`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<tr><td><button>`);\nexports.default = $prelude0 => {\n    const { createSignal, For } = $prelude0();\n    return () => {\n        const [ids, setIds] = createSignal([1, 2, 3, 4, 5]);\n        return (() => {\n            var _el$ = _tmpl$(), _el$2 = _el$.firstChild;\n            (0, web_4.insert)(_el$2, (0, web_5.createComponent)(For, {\n                get each() {\n                    return ids();\n                },\n                children: id => (() => {\n                    var _el$3 = _tmpl$2(), _el$4 = _el$3.firstChild, _el$5 = _el$4.firstChild;\n                    (0, web_3.setAttribute)(_el$3, "id", "row-" + id);\n                    _el$5.$$click = () => setIds(ids().filter(each => each !== id));\n                    (0, web_4.insert)(_el$5, "remove " + id);\n                    return _el$3;\n                })()\n            }));\n            return _el$;\n        })();\n    };\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;;;kBAeyBA,SAAA;;WAAA;QACvB,MAAM,CAACC,GAAG,EAAEC,MAAM,CAAC,GAAGC,YAAY,CAAW,CAAC,CAAC,EAAE,CAAC,EAAE,CAAC,EAAE,CAAC,EAAE,CAAC,CAAC,CAAC;QAC7D;YAAA,IAAAC,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA;YAAAC,gBAAA,EAAAF,KAAA,EAAAG,yBAAA,EAGOC,GAAG;gBAAA,IAACC,IAAIA;oBAAA,OAAEV,GAAG,EAAE;gBAAA;gBAAAW,QAAA,EACZC,EAAU;oBAAA,IAAAC,KAAA,GAAAC,OAAA,IAAAC,KAAA,GAAAF,KAAA,CAAAP,UAAA,EAAAU,KAAA,GAAAD,KAAA,CAAAT,UAAA;oBAAAW,sBAAA,EAAAJ,KAAA,QACF,MAAM,GAAGD,EAAE;oBAAAI,KAAA,CAAAE,OAAA,GAGJ,MAAMjB,MAAM,CAACD,GAAG,EAAE,CAACmB,MAAM,CAAET,IAAI,IAAKA,IAAI,KAAKE,EAAE,CAAC,CAAC;oBAAAL,gBAAA,EAAAS,KAAA,EAEzD,SAAS,GAAGJ,EAAE;oBAAA,OAAAC,KAAA;gBAAA;aAItB;YAAA,OAAAV,IAAA;QAAA;IAKX,CAAC;CAAA;AAAAiB,wBAAA","names":["$prelude0","ids","setIds","createSignal","_el$","_tmpl$","_el$2","firstChild","_$insert","_$createComponent","For","each","children","id","_el$3","_tmpl$2","_el$4","_el$5","_$setAttribute","$$click","filter","_$delegateEvents"],"ignoreList":[],"sources":["dom-writes/remove-row.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_3 = {
  id: "3gl8l1m3tius9:40:52",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($RemovableRows => (0, web_1.createComponent)($RemovableRows, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAuCuDA,QAAA,KAAAC,cAAA,IAAAC,yBAAA,EAACD,cAAc,KAAG,EAAjBD,QAAA,EAAc,CAAG","names":["$splice0","$RemovableRows","_$createComponent"],"ignoreList":[],"sources":["dom-writes/remove-row.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const cs = prelude.cs;
// js-framework-benchmark's "remove row": one row in the middle goes. The rows
// after it close up by staying where they are, so what is written is the one
// removal.
const RemovableRows = cs.create($module_2, [$prelude_1]);
it("a removal takes out the one row", async () => {
  const { container } = render(
    await evaluate(() => cs.create($module_3, [RemovableRows])),
  );
  const written = watchWrites(container);
  await userEvent.click(screen.getByRole("button", { name: "remove 3" }));
  assert.deepEqual(written(), ["tbody − tr#row-3"]);
});
