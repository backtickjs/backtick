// 8:28
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => () => {
    let n = 10;
    n += 5;
    n -= 3;
    n *= 2;
    n /= 4;
    n %= 4;
    let text = "a";
    text += "b";
    let total = 1;
    const answered = (total += 2);
    let x = 1;
    x += x = 5;
    return [n, text, answered, total, x];
});
}

// 25:47
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => $splice0()());
}
