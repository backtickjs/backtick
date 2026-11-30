// 7:22
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => () => {
    return [
        Array.isArray([]),
        Array.isArray([1, 2]),
        Array.isArray("ab"),
        Array.isArray({ length: 0 }),
        Array.isArray(null),
    ];
});
}

// 18:41
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => $splice0()());
}
