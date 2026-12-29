import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";
const $module_1 = {
  id: "3dzpaf9re26eo",
  code: "(module, exports, require) => {\nexports.default = ($splice0, $splice1) => () => {\n    const outer = $splice0();\n    return $splice1(outer)();\n};\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBAiBY,CAAAA,QAAA,EAAAC,QAAA;IACR,MAAMC,KAAK,GAAGF,QAAA,EAAM;IACpB,OAAOC,QAAA,CAAAC,KAAA,CAGJ,EAAE;AACP,CAAC","names":["$splice0","$splice1","outer"],"ignoreList":[],"sources":["captures/deep-capture.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: ["outer$1tunhqne0pur1$0"] },
  ],
  dependencies: [],
  scope: "function",
};
const $module_2 = {
  id: "1yiq9aibn5iuy",
  code: "(module, exports, require) => {\nexports.default = ($splice0, $capture1) => () => {\n    const middle = 10;\n    return middle + $splice0($capture1);\n};\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBAmBgB,CAAAA,QAAA,EAAAC,SAAA;IACV,MAAMC,MAAM,GAAG,EAAE;IACjB,OAAOA,MAAM,GAAGF,QAAA,CAAAC,SAAA,CAAY;AAC9B,CAAC","names":["$splice0","$capture1","middle"],"ignoreList":[],"sources":["captures/deep-capture.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "capture", key: "outer$1tunhqne0pur1$0" },
  ],
  dependencies: [],
  scope: "function",
};
const $module_3 = {
  id: "3v2g7e3prg05w",
  code: "(module, exports, require) => {\nexports.default = $capture0 => $capture0;\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBAqB2BA,SAAA,IAAAA,SAAK","names":["$capture0"],"ignoreList":[],"sources":["captures/deep-capture.test.tsx"]}',
  params: [{ kind: "capture", key: "outer$1tunhqne0pur1$0" }],
  dependencies: [],
  scope: "function",
};
const $module_4 = {
  id: "1c69ze4p8zxus",
  code: "(module, exports, require) => {\nexports.default = ($splice0, $splice1) => $splice0()() + $splice1()();\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBA2B0C,CAAAA,QAAA,EAAAC,QAAA,KAAAD,QAAA,EAAc,EAAE,GAAGC,QAAA,EAAc,EAAE","names":["$splice0","$splice1"],"ignoreList":[],"sources":["captures/deep-capture.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
const $module_5 = {
  id: "lbhyklkn33pp",
  code: "(module, exports, require) => {\nexports.default = () => 1;\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBA2BoD,OAAC","names":[],"ignoreList":[],"sources":["captures/deep-capture.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "function",
};
const $module_6 = {
  id: "tv8am2syzqhl",
  code: "(module, exports, require) => {\nexports.default = () => 2;\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBA2BuE,OAAC","names":[],"ignoreList":[],"sources":["captures/deep-capture.test.tsx"]}',
  params: [],
  dependencies: [],
  scope: "function",
};
// Three scripts, and the binding skips the middle one.
//
// The outer script declares `outer`; the innermost references it. The script
// between them neither declares nor mentions it, so it has no capture of its
// own — the binding still has to reach through it, and the outer script has to
// know its declaration escaped even though the script that took it is two
// levels down.
//
// Two call sites make the outer script polymorphic, so its splice arrives as a
// thunk: `captured` is what the hole hands that thunk, which is the only place
// a wrong answer would show up.
function wrap(start) {
  return cs.create($module_1, [
    start,
    cs.create($module_2, [cs.create($module_3, [])]),
  ]);
}
it("deepCapture", async (t) => {
  await snapshotCase(
    t,
    "deepCapture",
    cs.create($module_4, [
      wrap(cs.create($module_5, [])),
      wrap(cs.create($module_6, [])),
    ]),
  );
});
