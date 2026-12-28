// 6:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ createRoot: require("solid-js").createRoot, }));
}

// 24:31
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createRoot } = $prelude0();
    return createRoot(() => CLIENT_FLAG);
});
}
