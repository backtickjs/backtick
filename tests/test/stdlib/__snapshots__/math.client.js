// 8:14
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => () => {
    const rounded = Math.round(2.5) + "," + Math.round(-2.5) + "," + Math.round(-0.5);
    const edges = Math.floor(-1.5) + "," + Math.ceil(-1.5) + "," + Math.trunc(-1.5);
    const picks = Math.min(3, 1, 2) + "," + Math.max(3, 1, 2) + "," + Math.abs(-4);
    return (rounded +
        "|" +
        edges +
        "|" +
        picks +
        "|" +
        Math.sqrt(9) +
        "," +
        Math.sign(-8) +
        "," +
        Math.fround(1.5) +
        "|" +
        (Math.PI > 3.14) +
        "," +
        (Math.E > 2.71));
});
}

// 35:33
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => $splice0()());
}
