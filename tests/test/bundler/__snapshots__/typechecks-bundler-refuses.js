import assert from "node:assert/strict";
import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { bundle } from "../evaluate.ts";
const $module_1 = {
  id: "1jkg6f2cr6vos",
  code: "(module, exports, require) => {\nexports.default = $splice0 => $splice0().title;\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBAkBiCA,QAAA,IAAAA,QAAA,EAAK,CAACC,KAAK","names":["$splice0","title"],"ignoreList":[],"sources":["bundler/typechecks-bundler-refuses.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_2 = {
  id: "3d6e42u9y4528",
  code: "(module, exports, require) => {\nexports.default = $splice0 => $splice0().title;\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBAgCiCA,QAAA,IAAAA,QAAA,EAAK,CAACC,KAAK","names":["$splice0","title"],"ignoreList":[],"sources":["bundler/typechecks-bundler-refuses.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_3 = {
  id: "3gh7v6w28jctg",
  code: "(module, exports, require) => {\nexports.default = $splice0 => $splice0().name;\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBAqDiCA,QAAA,IAAAA,QAAA,EAAK,CAACC,IAAI","names":["$splice0","name"],"ignoreList":[],"sources":["bundler/typechecks-bundler-refuses.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_4 = {
  id: "3hsakgii0i5qa",
  code: "(module, exports, require) => {\nexports.default = $splice0 => String($splice0());\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBA0DqBA,QAAA,IAAAC,MAAM,CAACD,QAAA,EAAO,CAAC","names":["$splice0","String"],"ignoreList":[],"sources":["bundler/typechecks-bundler-refuses.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_5 = {
  id: "3noqoyvl801c8",
  code: "(module, exports, require) => {\nexports.default = $splice0 => String($splice0());\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBA2DiCA,QAAA,IAAAC,MAAM,CAACD,QAAA,EAAO,CAAC","names":["$splice0","String"],"ignoreList":[],"sources":["bundler/typechecks-bundler-refuses.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_6 = {
  id: "2o5xpb1ozsbh8",
  code: "(module, exports, require) => {\nexports.default = ($splice0, $splice1) => $splice0().first.name + $splice1().second.name;\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBAiEkB,CAAAA,QAAA,EAAAC,QAAA,KAAAD,QAAA,EAAK,CAACE,KAAK,CAACC,IAAI,GAAGF,QAAA,EAAK,CAACG,MAAM,CAACD,IAAI","names":["$splice0","$splice1","first","name","second"],"ignoreList":[],"sources":["bundler/typechecks-bundler-refuses.test.tsx"]}',
  params: [
    { kind: "splice", bindings: [] },
    { kind: "splice", bindings: [] },
  ],
  dependencies: [],
  scope: "function",
};
const $module_7 = {
  id: "179y4nb357mce",
  code: "(module, exports, require) => {\nexports.default = $splice0 => $splice0()();\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBAyEiCA,QAAA,IAAAA,QAAA,EAAO,EAAE","names":["$splice0"],"ignoreList":[],"sources":["bundler/typechecks-bundler-refuses.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_8 = {
  id: "385e2tg28nc9x",
  code: "(module, exports, require) => {\nexports.default = $splice0 => $splice0();\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBAkFiCA,QAAA,IAAAA,QAAA,EAAI","names":["$splice0"],"ignoreList":[],"sources":["bundler/typechecks-bundler-refuses.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
const $module_9 = {
  id: "2ub4iipp16m58",
  code: '(module, exports, require) => {\nexports.default = () => require("analytics").track;\n}',
  map: '{"version":3,"file":"module.jsx","mappings":";kBA2FqB,MAAAA,OAAO,CAAC,WAAW,CAAC,CAACC,KAAK","names":["require","track"],"ignoreList":[],"sources":["bundler/typechecks-bundler-refuses.test.tsx"]}',
  params: [],
  dependencies: ["analytics"],
  scope: "function",
};
const $module_10 = {
  id: "23shtdxbpe9fh",
  code: "(module, exports, require) => {\nexports.default = $splice0 => () => $splice0()();\n}",
  map: '{"version":3,"file":"module.jsx","mappings":";kBA4FiCA,QAAA,UAAMA,QAAA,EAAQ,EAAE","names":["$splice0"],"ignoreList":[],"sources":["bundler/typechecks-bundler-refuses.test.tsx"]}',
  params: [{ kind: "splice", bindings: [] }],
  dependencies: [],
  scope: "function",
};
// What the typechecker accepts and the bundler refuses: each splice below
// type-checks, and fails only when the server bundles it.
// A gap in the types: an instance whose members are all data looks, to
// TypeScript, like a plain object, so it splices member by member. Only the
// bundler sees its class.
class TodoRecord {
  title = "Ship";
  done = false;
}
it("a class instance with only data members", async () => {
  const todo = new TodoRecord();
  await assert.rejects(bundle(cs.create($module_1, [todo])), {
    message:
      "Can't splice this `TodoRecord` instance: only plain objects cross into a client script. Build one with a client function instead.",
  });
});
it("a class instance typed as an interface", async () => {
  const todo = new TodoRecord();
  await assert.rejects(bundle(cs.create($module_2, [todo])), {
    message:
      "Can't splice this `TodoRecord` instance: only plain objects cross into a client script. Build one with a client function instead.",
  });
});
const message =
  "Can't splice a value that contains itself. Break the cycle before splicing it.";
it("an object that contains itself", async () => {
  const link = { name: "a", next: null };
  link.next = link;
  await assert.rejects(bundle(cs.create($module_3, [link])), { message });
});
it("a cycle through a script's splice", async () => {
  const holder = { script: null };
  holder.script = cs.create($module_4, [holder]);
  await assert.rejects(bundle(cs.create($module_5, [holder])), { message });
});
it("a value used in two places is no cycle", async () => {
  const shared = { name: "shared" };
  const pair = { first: shared, second: shared };
  await bundle(cs.create($module_6, [pair, pair]));
});
// By design: `any` opts out of the typechecker, so a host function it hides
// is refused where the bundler meets it. Its name isn't a component's, so the
// message doesn't suggest drawing `<hidden />`, which would be a client tag.
it("a host function typed as any", async () => {
  const hidden = () => 1;
  await assert.rejects(bundle(cs.create($module_7, [hidden])), {
    message:
      "Can't splice the host function `hidden`: it only runs on the host. Write a client function, cs`(n: number) => …`, or draw a server component as a tag, `{${<Name />}}`.",
  });
});
// By design, as above: a symbol is the same symbol only where it was made.
it("a symbol typed as any", async () => {
  const key = Symbol("key");
  await assert.rejects(bundle(cs.create($module_8, [key])), {
    message:
      "Can't splice a symbol: it can't cross to the client. Splice a string and make the symbol in a script, cs`Symbol.for($key)`.",
  });
});
// By design: what the app provides is the server's `modules`, which
// only the bundler reads.
it("an import from a package the app doesn't provide", async () => {
  const missing = cs.create($module_9, []);
  await assert.rejects(bundle(cs.create($module_10, [missing])), {
    message:
      'The bundle requires "analytics", which isn\'t in the app\'s moduleMap. Add it there, or check `supports("analytics", "*")` for builds already out.',
  });
});
