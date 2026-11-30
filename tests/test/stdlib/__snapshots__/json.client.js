// 8:23
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => () => {
    const numbers = JSON.stringify([1, 2, 3]);
    const text = JSON.stringify("hi");
    const flag = JSON.stringify(true);
    const held = JSON.stringify({ a: 1, b: "two" });
    const back = JSON.parse(numbers);
    return (numbers +
        "|" +
        text +
        "|" +
        flag +
        "|" +
        held +
        "|" +
        JSON.stringify(back) +
        "|" +
        JSON.stringify(JSON.parse(held)));
});
}

// 30:42
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => $splice0()());
}
