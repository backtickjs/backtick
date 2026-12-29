// 7:17
(module, exports, require) => {
exports.default = (() => () => {
    let total = 0;
    for (let i = 0; i < 5; i = i + 1) {
        total = total + i;
    }
    return total;
});
}

// 16:36
(module, exports, require) => {
exports.default = (($splice0) => $splice0()());
}
