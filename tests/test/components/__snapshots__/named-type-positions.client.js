// 5:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ For: require("solid-js").For, createSignal: require("solid-js").createSignal, }));
}

// 21:14
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal, For } = $prelude0();
    return () => {
        const [rows, setRows] = createSignal([]);
        const add = (row) => {
            setRows([row]);
        };
        const label = (row) => {
            return row.label;
        };
        return (<div>
      <span onclick={() => add({ id: 1, label: "one" })}>add</span>
      <div>
        <For each={rows()}>{(row) => <span>{label(row)}</span>}</For>
      </div>
    </div>);
    };
});
}

// 40:33
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Rows => <$Rows />)($splice0()));
}
