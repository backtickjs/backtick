// 6:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ createRoot: require("solid-js").createRoot, greet: require("app").greet, storage: require("app").storage, }));
}

// 18:33
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createRoot, greet } = $prelude0();
    return createRoot(() => greet());
});
}

// 25:22
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createRoot, storage } = $prelude0();
    return createRoot(() => storage.get("greeting"));
});
}
