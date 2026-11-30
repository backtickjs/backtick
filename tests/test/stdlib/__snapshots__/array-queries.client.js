// 8:22
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => () => {
    const coins = [1, 2, 3, 4];
    return {
        at: [coins.at(0), coins.at(-1), coins.at(9)],
        every: coins.every((n) => n > 0),
        some: coins.some((n) => n > 3),
        findLast: coins.findLast((n) => n < 3),
        findLastIndex: coins.findLastIndex((n) => n < 3),
        flatMap: coins.flatMap((n) => [n, n * 10]),
        reduceRight: coins.reduceRight((text, n) => text + n, ""),
        unchanged: coins,
    };
});
}

// 23:41
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => $splice0()());
}
