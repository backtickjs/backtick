// 5:15
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => require("solid-js"));
}

// 11:17
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => (initial) => {
    const [count, setCount] = $splice0().createSignal(initial);
    return {
        get: () => count(),
        add: (n) => {
            setCount(count() + n);
        },
    };
});
}

// 21:24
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

// 35:43
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => $splice0()());
}
