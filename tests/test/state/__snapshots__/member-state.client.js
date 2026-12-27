// 6:15
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => require("solid-js"));
}

// 20:20
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1, $splice2) => () => {
    const build = (from) => {
        return Array.from({ length: 3 }, (_, at) => {
            return {
                id: from + at,
                label: $splice0().createSignal("row " + (from + at)),
            };
        });
    };
    const [held, setHeld] = $splice1().createSignal(build(1));
    return (<div>
      <ul class="rows">
        {($Solid => <$Solid.For each={held()}>
          {(row) => (<li onclick={() => row.label[1]("pressed")}>{row.label[0]()}</li>)}
        </$Solid.For>)($splice2())}
      </ul>
    </div>);
});
}

// 46:39
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($MemberRows => <$MemberRows />)($splice0()));
}
