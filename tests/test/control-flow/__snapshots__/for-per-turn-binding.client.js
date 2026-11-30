// 8:27
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => () => {
    let last = () => 0;
    for (let i = 0; i < 3; i = i + 1) {
        last = () => i;
    }
    return last();
});
}

// 17:46
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => $splice0()());
}
