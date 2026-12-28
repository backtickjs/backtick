// 6:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ For: require("solid-js").For, createSignal: require("solid-js").createSignal, }));
}

// 22:20
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal, For } = $prelude0();
    return () => {
        const build = (from) => {
            return Array.from({ length: 3 }, (_, at) => {
                return {
                    id: from + at,
                    label: createSignal("row " + (from + at)),
                };
            });
        };
        const [held, setHeld] = createSignal(build(1));
        return (<div>
      <ul class="rows">
        <For each={held()}>
          {(row) => (<li onclick={() => row.label[1]("pressed")}>{row.label[0]()}</li>)}
        </For>
      </ul>
    </div>);
    };
});
}

// 48:39
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($MemberRows => <$MemberRows />)($splice0()));
}
