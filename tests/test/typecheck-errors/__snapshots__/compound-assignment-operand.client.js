// 5:25
(module, exports, require) => {
exports.default = (() => () => {
    const n = 0;
    n += 1;
    return n;
});
}

// 12:22
(module, exports, require) => {
exports.default = (() => () => {
    let n = 1;
    n -= "a";
    return n;
});
}
