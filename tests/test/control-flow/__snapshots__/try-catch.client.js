// 5:18
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => () => {
    const message = "boom";
    try {
        throw message;
    }
    catch (error) {
        if (error === message) {
            return "caught boom";
        }
        return "caught something else";
    }
});
}

// 18:37
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => $splice0()());
}
