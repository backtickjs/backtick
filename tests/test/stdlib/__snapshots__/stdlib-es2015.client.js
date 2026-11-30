// 8:22
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => () => {
    const xs = [3, 8, 12, 5];
    const word = "backtick";
    return {
        found: xs.find((x) => x > 7),
        missing: xs.find((x) => x > 100) === undefined,
        at: xs.findIndex((x) => x > 7),
        nowhere: xs.findIndex((x) => x > 100),
        includes: word.includes("tick"),
        startsWith: word.startsWith("back"),
        endsWith: word.endsWith("tick", 4),
        repeated: "ab".repeat(3),
        codePoint: "\u{1F600}".codePointAt(0),
        keys: Object.keys({ a: 1, b: 2 }),
    };
});
}

// 26:41
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => $splice0()());
}
