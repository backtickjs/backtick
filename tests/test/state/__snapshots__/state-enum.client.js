// 6:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ createSignal: require("solid-js").createSignal, }));
}

// 22:49
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => (c) => {
    return c === $splice0() ? "blue" : "red";
});
}

// 26:16
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0, $splice1, $splice2, $splice3) => {
    const { createSignal } = $prelude0();
    return () => {
        const [held, setHeld] = createSignal($splice1());
        return (<span onclick={() => setHeld($splice2())}>{$splice3()(held())}</span>);
    };
});
}

// 34:35
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Swatch => <$Swatch />)($splice0()));
}
