// 7:25
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => () => {
    let count = 0;
    const bump = () => {
        count = count + 1;
        return count;
    };
    return bump() + bump();
});
}

// 17:44
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => $splice0()());
}
