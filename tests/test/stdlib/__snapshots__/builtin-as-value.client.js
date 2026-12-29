// 12:24
(module, exports, require) => {
exports.default = (() => () => {
    const floor = Math.floor;
    const apply = (f, n) => f(n);
    return floor(3.5) + apply(Math.ceil, 3.5);
});
}

// 19:43
(module, exports, require) => {
exports.default = (($splice0) => $splice0()());
}
