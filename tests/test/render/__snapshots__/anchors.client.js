// 10:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ For: require("solid-js").For, createRoot: require("solid-js").createRoot, createSignal: require("solid-js").createSignal, insert: require("solid-js/web").insert, }));
}

// 34:14
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal, For } = $prelude0();
    return () => {
        const [ids, setIds] = createSignal([1, 2, 3]);
        const clear = () => {
            setIds([]);
        };
        return (<>
      <span onclick={clear}>clear</span>
      <For each={ids()}>{(id) => <span>{"row " + id}</span>}</For>
    </>);
    };
});
}

// 48:33
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Rows => <$Rows />)($splice0()));
}

// 92:34
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0, $splice1, $splice2, $splice3) => {
    const { createRoot, insert } = $prelude0();
    return createRoot((dispose) => {
        const parent = document.getElementById($splice1());
        insert(parent, $splice2(), parent.querySelector($splice3()));
        return dispose;
    });
});
}

// 105:18
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Rows => <$Rows />)($splice0()));
}

// 125:18
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Rows => <$Rows />)($splice0()));
}

// 140:18
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Rows => <$Rows />)($splice0()));
}

// 151:18
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Rows => <$Rows />)($splice0()));
}

// 152:18
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Rows => <$Rows />)($splice0()));
}
