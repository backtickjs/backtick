// 5:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ createSignal: require("solid-js").createSignal, }));
}

// 27:30
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0, $splice1, $splice2, $splice3) => {
    const { createSignal } = $prelude0();
    return () => {
        const [n, setN] = createSignal($splice1());
        setN(6);
        const [c, setC] = createSignal($splice2());
        setC($splice3());
        return [n(), c()];
    };
});
}

// 36:49
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => $splice0()());
}
