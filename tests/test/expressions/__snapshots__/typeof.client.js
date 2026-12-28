// 5:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ createSignal: require("solid-js").createSignal, }));
}

// 11:21
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal } = $prelude0();
    return () => {
        const count = createSignal(0);
        return [
            typeof undefined,
            typeof null,
            typeof true,
            typeof 1,
            typeof "a",
            typeof [1],
            typeof { a: 1 },
            typeof ((n) => n),
            typeof Math.floor,
            typeof count,
        ];
    };
});
}

// 28:40
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => $splice0()());
}

// 32:23
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => () => {
    const measure = (v) => typeof v === "string" ? v.length : v * 2;
    return [measure("abc"), measure(4)];
});
}

// 39:42
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => $splice0()());
}
