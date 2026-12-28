// 5:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ createSignal: require("solid-js").createSignal, }));
}

// 13:17
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal } = $prelude0();
    return (initial) => {
        const [count, setCount] = createSignal(initial);
        return {
            get: () => count(),
            add: (n) => {
                setCount(count() + n);
            },
        };
    };
});
}

// 23:24
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => () => {
    const c = $splice0()(10);
    return (<button onclick={() => {
            c.add(5);
        }}>
      {c.get()}
    </button>);
});
}

// 37:43
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => $splice0()());
}
