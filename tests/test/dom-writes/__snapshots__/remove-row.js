import assert from "node:assert/strict";
import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { watchWrites } from "./writes.ts";
import { evaluate } from "../evaluate.ts";
const $module_1 = {
  id: "2vw94p4n1uzhq:9:14",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => require("solid-js");\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBAQiB,MAAAA,OAAO,CAAC,UAAU,CAAC","names":["require"],"ignoreList":[],"sources":["dom-writes/remove-row.test.tsx"]}',
  params: [],
  dependencies: ["solid-js"],
  scope: "module",
};
const $module_2 = {
  id: "2vw94p4n1uzhq:14:22",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nconst web_4 = require("solid-js/web");\nconst web_5 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<table><tbody>`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<tr><td><button>`);\nexports.default = ($splice0, $splice1) => () => {\n    const [ids, setIds] = $splice0().createSignal([1, 2, 3, 4, 5]);\n    return (() => {\n        var _el$ = _tmpl$(), _el$2 = _el$.firstChild;\n        (0, web_5.insert)(_el$2, () => ($Solid => (0, web_4.createComponent)($Solid.For, {\n            get each() {\n                return ids();\n            },\n            children: id => (() => {\n                var _el$3 = _tmpl$2(), _el$4 = _el$3.firstChild, _el$5 = _el$4.firstChild;\n                (0, web_3.setAttribute)(_el$3, "id", "row-" + id);\n                _el$5.$$click = () => setIds(ids().filter(each => each !== id));\n                (0, web_5.insert)(_el$5, "remove " + id);\n                return _el$3;\n            })()\n        }))($splice1()));\n        return _el$;\n    })();\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;;;kBAayB,CAAAA,QAAA,EAAAC,QAAA;IACvB,MAAM,CAACC,GAAG,EAAEC,MAAM,CAAC,GAAGH,QAAA,EAAM,CAACI,YAAY,CAAW,CAAC,CAAC,EAAE,CAAC,EAAE,CAAC,EAAE,CAAC,EAAE,CAAC,CAAC,CAAC;IACpE;QAAA,IAAAC,IAAA,GAAAC,MAAA,IAAAC,KAAA,GAAAF,IAAA,CAAAG,UAAA;QAAAC,gBAAA,EAAAF,KAAA,QAGM,CAAAG,MAAA,IAAAC,yBAAA,EAACD,MAAM,CAACE,GAAG;YAAA,IAACC,IAAIA;gBAAA,OAAEX,GAAG,EAAE;YAAA;YAAAY,QAAA,EACnBC,EAAU;gBAAA,IAAAC,KAAA,GAAAC,OAAA,IAAAC,KAAA,GAAAF,KAAA,CAAAR,UAAA,EAAAW,KAAA,GAAAD,KAAA,CAAAV,UAAA;gBAAAY,sBAAA,EAAAJ,KAAA,QACF,MAAM,GAAGD,EAAE;gBAAAI,KAAA,CAAAE,OAAA,GAGJ,MAAMlB,MAAM,CAACD,GAAG,EAAE,CAACoB,MAAM,CAAET,IAAI,IAAKA,IAAI,KAAKE,EAAE,CAAC,CAAC;gBAAAN,gBAAA,EAAAU,KAAA,EAEzD,SAAS,GAAGJ,EAAE;gBAAA,OAAAC,KAAA;YAAA;SAItB,CACU,EAZZf,QAAA,EAAM,CAaT;QAAA,OAAAI,IAAA;IAAA;AAGN,CAAC;AAAAkB,wBAAA","names":["$splice0","$splice1","ids","setIds","createSignal","_el$","_tmpl$","_el$2","firstChild","_$insert","$Solid","_$createComponent","For","each","children","id","_el$3","_tmpl$2","_el$4","_el$5","_$setAttribute","$$click","filter","_$delegateEvents"],"ignoreList":[],"sources":["dom-writes/remove-row.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_3 = {
  id: "2vw94p4n1uzhq:38:52",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($RemovableRows => (0, web_1.createComponent)($RemovableRows, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAqCuDA,QAAA,KAAAC,cAAA,IAAAC,yBAAA,EAACD,cAAc,KAAG,EAAjBD,QAAA,EAAc,CAAG","names":["$splice0","$RemovableRows","_$createComponent"],"ignoreList":[],"sources":["dom-writes/remove-row.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const Solid = cs.create($module_1, []);
// js-framework-benchmark's "remove row": one row in the middle goes. The rows
// after it close up by staying where they are, so what is written is the one
// removal.
const RemovableRows = cs.create($module_2, [Solid, Solid]);
it("a removal takes out the one row", async () => {
  const { container } = render(
    await evaluate(() => cs.create($module_3, [RemovableRows])),
  );
  const written = watchWrites(container);
  await userEvent.click(screen.getByRole("button", { name: "remove 3" }));
  assert.deepEqual(written(), ["tbody − tr#row-3"]);
});
