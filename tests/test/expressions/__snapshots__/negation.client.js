// 14:5
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => (count) => {
    const floor = -1;
    const step = -count;
    return floor + step + -2;
});
}

// 27:5
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => (() => {
    return 1 / -0;
})());
}
