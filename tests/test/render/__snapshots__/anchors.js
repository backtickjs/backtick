import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import { evaluate } from "../evaluate.ts";
import { prelude } from "@backtickjs/core";
import { screen } from "@solidjs/testing-library";
import { userEvent } from "@testing-library/user-event";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "3afdgf8pbdg5o:10:11",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = () => ({\n    For: require("solid-js").For,\n    createRoot: require("solid-js").createRoot,\n    createSignal: require("solid-js").createSignal,\n    insert: require("solid-js/web").insert\n});\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBASmB;IACRA,GAAA,EAAAC,OAAA,aAAAD,GAAA;IAAKE,UAAA,EAAAD,OAAA,aAAAC,UAAA;IAAYC,YAAA,EAAAF,OAAA,aAAAE,YAAA;IACjBC,MAAA,EAAAH,OAAA,iBAAAG;CAAA","names":["For","require","createRoot","createSignal","insert"],"ignoreList":[],"sources":["render/anchors.test.tsx"]}',
  params: [],
  dependencies: ["solid-js", "solid-js/web"],
  scope: "module",
};
const $prelude_1 = prelude.cs.create($module_1, []);
const $module_2 = {
  id: "3afdgf8pbdg5o:34:13",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nconst web_2 = require("solid-js/web");\nconst web_3 = require("solid-js/web");\nconst web_4 = require("solid-js/web");\nvar _tmpl$ = /*#__PURE__*/ (0, web_1.template)(`<span>clear`), _tmpl$2 = /*#__PURE__*/ (0, web_1.template)(`<span>`);\nexports.default = $prelude0 => {\n    const { createSignal, For } = $prelude0();\n    return () => {\n        const [ids, setIds] = createSignal([1, 2, 3]);\n        const clear = () => {\n            setIds([]);\n        };\n        return [(() => {\n                var _el$ = _tmpl$();\n                _el$.$$click = clear;\n                return _el$;\n            })(), (0, web_4.createComponent)(For, {\n                get each() {\n                    return ids();\n                },\n                children: id => (() => {\n                    var _el$2 = _tmpl$2();\n                    (0, web_3.insert)(_el$2, "row " + id);\n                    return _el$2;\n                })()\n            })];\n    };\n};\n(0, web_2.delegateEvents)(["click"]);\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;;;;;kBAiCgBA,SAAA;;WAAA;QACd,MAAM,CAACC,GAAG,EAAEC,MAAM,CAAC,GAAGC,YAAY,CAAW,CAAC,CAAC,EAAE,CAAC,EAAE,CAAC,CAAC,CAAC;QACvD,MAAMC,KAAK,GAAGA,GAAA;YACZF,MAAM,CAAC,EAAE,CAAC;QACZ,CAAC;QACD;gBAAA,IAAAG,IAAA,GAAAC,MAAA;gBAAAD,IAAA,CAAAE,OAAA,GAEmBH,KAAK;gBAAA,OAAAC,IAAA;YAAA,MAAAG,yBAAA,EACnBC,GAAG;gBAAA,IAACC,IAAIA;oBAAA,OAAET,GAAG,EAAE;gBAAA;gBAAAU,QAAA,EAAIC,EAAU;oBAAA,IAAAC,KAAA,GAAAC,OAAA;oBAAAC,gBAAA,EAAAF,KAAA,EAAY,MAAM,GAAGD,EAAE;oBAAA,OAAAC,KAAA;gBAAA;aAAQ;IAGnE,CAAC;CAAA;AAAAG,wBAAA","names":["$prelude0","ids","setIds","createSignal","clear","_el$","_tmpl$","$$click","_$createComponent","For","each","children","id","_el$2","_tmpl$2","_$insert","_$delegateEvents"],"ignoreList":[],"sources":["render/anchors.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "module",
};
const $module_3 = {
  id: "3afdgf8pbdg5o:48:32",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Rows => (0, web_1.createComponent)($Rows, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBA+CmCA,QAAA,KAAAC,KAAA,IAAAC,yBAAA,EAACD,KAAK,KAAG,EAARD,QAAA,EAAK,CAAG","names":["$splice0","$Rows","_$createComponent"],"ignoreList":[],"sources":["render/anchors.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_4 = {
  id: "3afdgf8pbdg5o:92:33",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nexports.default = ($prelude0, $splice1, $splice2, $splice3) => {\n    const { createRoot, insert } = $prelude0();\n    return createRoot(dispose => {\n        const parent = document.getElementById($splice1());\n        insert(parent, $splice2(), parent.querySelector($splice3()));\n        return dispose;\n    });\n};\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;kBA2FoC,CAAAA,SAAA,EAAAC,QAAA,EAAAC,QAAA,EAAAC,QAAA;;WAAAC,UAAU,CAAEC,OAAmB;QAC/D,MAAMC,MAAM,GAAGC,QAAQ,CAACC,cAAc,CAACP,QAAA,EAAG,CAAE;QAC5CQ,MAAM,CAACH,MAAM,EAAEJ,QAAA,EAAM,EAAEI,MAAM,CAACI,aAAa,CAACP,QAAA,EAAS,CAAC,CAAC;QACvD,OAAOE,OAAO;IAChB,CAAC,CAAC;CAAA","names":["$prelude0","$splice1","$splice2","$splice3","createRoot","dispose","parent","document","getElementById","insert","querySelector"],"ignoreList":[],"sources":["render/anchors.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
const $module_5 = {
  id: "3afdgf8pbdg5o:105:17",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Rows => (0, web_1.createComponent)($Rows, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAwGoBA,QAAA,KAAAC,KAAA,IAAAC,yBAAA,EAACD,KAAK,KAAG,EAARD,QAAA,EAAK,CAAG","names":["$splice0","$Rows","_$createComponent"],"ignoreList":[],"sources":["render/anchors.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_6 = {
  id: "3afdgf8pbdg5o:125:17",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Rows => (0, web_1.createComponent)($Rows, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBA4HoBA,QAAA,KAAAC,KAAA,IAAAC,yBAAA,EAACD,KAAK,KAAG,EAARD,QAAA,EAAK,CAAG","names":["$splice0","$Rows","_$createComponent"],"ignoreList":[],"sources":["render/anchors.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_7 = {
  id: "3afdgf8pbdg5o:140:17",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Rows => (0, web_1.createComponent)($Rows, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBA2IoBA,QAAA,KAAAC,KAAA,IAAAC,yBAAA,EAACD,KAAK,KAAG,EAARD,QAAA,EAAK,CAAG","names":["$splice0","$Rows","_$createComponent"],"ignoreList":[],"sources":["render/anchors.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_8 = {
  id: "3afdgf8pbdg5o:151:17",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Rows => (0, web_1.createComponent)($Rows, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAsJoBA,QAAA,KAAAC,KAAA,IAAAC,yBAAA,EAACD,KAAK,KAAG,EAARD,QAAA,EAAK,CAAG","names":["$splice0","$Rows","_$createComponent"],"ignoreList":[],"sources":["render/anchors.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const $module_9 = {
  id: "3afdgf8pbdg5o:152:17",
  code: '(module, exports, require) => {\n"use strict";\nObject.defineProperty(exports, "__esModule", { value: true });\nconst web_1 = require("solid-js/web");\nexports.default = $splice0 => ($Rows => (0, web_1.createComponent)($Rows, {}))($splice0());\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";;;;kBAuJoBA,QAAA,KAAAC,KAAA,IAAAC,yBAAA,EAACD,KAAK,KAAG,EAARD,QAAA,EAAK,CAAG","names":["$splice0","$Rows","_$createComponent"],"ignoreList":[],"sources":["render/anchors.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: ["solid-js/web"],
  scope: "function",
};
const cs = prelude.cs;
// Where a render draws, and what it may move.
//
// An anchor is one of the target's children: drawn in front of, and kept in
// front of. What the host holds on either side of it is the host's, so a target
// is never a render's to empty — the anchor is what says where the drawing
// ends.
//
// The web is what wants this — a bundle leaves a comment where it stood and
// draws in front of it, so a page's own markup keeps its order — but nothing
// here is the web's: an anchor is one of the host's own nodes, so this is the
// same claim on every target.
// A list at the root, with nothing wrapping it. What that makes the root is a
// stretch of the target rather than one node of it: emptying the list takes
// children away from the target itself, which is the one shape where what a
// render claims of its target is visible.
//
// The anchor tests below draw this into a target that is already holding
// something and empty it, which a claim to the whole target would take with it.
const Rows = cs.create($module_2, [$prelude_1]);
it("Rows", async (t) => {
  await snapshotCase(t, "Rows", cs.create($module_3, [Rows]));
});
// What a target holds, by tag — `#text` for the text nodes a drawing inserted,
// as a document names them.
function tags(parent) {
  return [...parent.childNodes].map((child) => child.nodeName.toLowerCase());
}
// What a drawing put in a target, as the nodes themselves.
function nodesIn(parent) {
  return [...parent.childNodes];
}
// The first drawing's button that empties its list.
const clearButton = () => screen.getAllByText("clear")[0];
// What each test drew and added to the page, taken down after it, last first.
const undo = [];
afterEach(() => {
  for (const step of undo.splice(0).reverse()) {
    step();
  }
});
// A target in the page holding the markup given, as a page's own would.
function target(html) {
  const main = document.createElement("main");
  main.id = `target-${undo.length}`;
  main.innerHTML = html;
  document.body.append(main);
  undo.push(() => main.remove());
  return main;
}
// Draws in front of the anchor `selector` names. `render` takes no anchor, so
// these insert at it with Solid's `insert`, in a root, in client code.
async function drawAt(value, parent, selector) {
  const id = parent.id;
  const unmount = await evaluate(
    cs.create($module_4, [$prelude_1, id, value, selector]),
  );
  undo.push(unmount);
}
describe("where a render draws", () => {
  it("draws in front of its anchor", async () => {
    const container = target(
      "<header></header><comment></comment><footer></footer>",
    );
    await drawAt(cs.create($module_5, [Rows]), container, "comment");
    assert.deepEqual(tags(container), [
      "header",
      "span",
      "span",
      "span",
      "span",
      "comment",
      "footer",
    ]);
  });
  it("leaves alone what the host holds on either side", async () => {
    // A root that is a list, emptied. A render that claimed its target would
    // take every child the target has, the host's own included; what is drawn
    // is what goes.
    const container = target(
      "<header></header><comment></comment><footer></footer>",
    );
    await drawAt(cs.create($module_6, [Rows]), container, "comment");
    const [before] = nodesIn(container);
    const after = nodesIn(container).at(-1);
    await userEvent.click(clearButton());
    assert.deepEqual(tags(container), ["header", "span", "comment", "footer"]);
    assert.equal(nodesIn(container)[0], before);
    assert.equal(nodesIn(container).at(-1), after);
  });
  it("never claims a target it was given nothing else of", async () => {
    // An anchor is always a node, so the path that empties a whole target is
    // one this cannot take — an empty target holding only the anchor included.
    const container = target("<comment></comment>");
    await drawAt(cs.create($module_7, [Rows]), container, "comment");
    await userEvent.click(clearButton());
    assert.deepEqual(tags(container), ["span", "comment"]);
  });
  it("holds two drawings apart in one target", async () => {
    // One page, two drawings: each at its own anchor, and a write to one leaves
    // the other where it is.
    const container = target("<comment-1></comment-1><comment-2></comment-2>");
    await drawAt(cs.create($module_8, [Rows]), container, "comment-1");
    await drawAt(cs.create($module_9, [Rows]), container, "comment-2");
    assert.deepEqual(tags(container), [
      "span",
      "span",
      "span",
      "span",
      "comment-1",
      "span",
      "span",
      "span",
      "span",
      "comment-2",
    ]);
    // Everything from the first anchor onwards, as the nodes it is.
    const first = container.querySelector("comment-1");
    const tail = nodesIn(container).slice(nodesIn(container).indexOf(first));
    await userEvent.click(clearButton());
    // The first drawing shrank and the second is the nodes it was, in order.
    assert.deepEqual(tags(container), [
      "span",
      "comment-1",
      "span",
      "span",
      "span",
      "span",
      "comment-2",
    ]);
    assert.deepEqual(
      nodesIn(container).slice(nodesIn(container).indexOf(first)),
      tail,
    );
  });
});
