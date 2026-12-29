// 5:25
(module, exports, require) => {
exports.default = (() => () => {
    const i = 0;
    i++;
    return i;
});
}

// 12:21
(module, exports, require) => {
exports.default = (() => () => {
    let s = "a";
    s++;
    return s;
});
}
