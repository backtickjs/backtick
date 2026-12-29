// 8:23
(module, exports, require) => {
exports.default = (() => () => {
    const base = { a: 1 };
    return { ...base, "...": 2 };
});
}

// 14:42
(module, exports, require) => {
exports.default = (($splice0) => $splice0()());
}
