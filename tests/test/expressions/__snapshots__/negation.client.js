// 14:5
(module, exports, require) => {
exports.default = (() => (count) => {
    const floor = -1;
    const step = -count;
    return floor + step + -2;
});
}

// 23:22
(module, exports, require) => {
exports.default = (() => () => {
    return 1 / -0;
});
}

// 28:41
(module, exports, require) => {
exports.default = (($splice0) => $splice0()());
}
