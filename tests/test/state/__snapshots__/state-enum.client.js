// 6:15
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => require("solid-js"));
}

// 20:49
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => (c) => {
    return c === $splice0() ? "blue" : "red";
});
}

// 24:16
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1, $splice2, $splice3) => () => {
    const [held, setHeld] = $splice0().createSignal($splice1());
    return (<span onclick={() => setHeld($splice2())}>{$splice3()(held())}</span>);
});
}

// 32:35
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Swatch => <$Swatch />)($splice0()));
}
