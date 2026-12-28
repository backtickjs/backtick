// 7:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ createRoot: require("solid-js").createRoot, geometry: require("app").geometry, }));
}

// 15:18
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createRoot, geometry } = $prelude0();
    return createRoot(() => new geometry.Circle(2).diameter);
});
}
