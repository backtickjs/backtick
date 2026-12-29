// 7:18
(module, exports, require) => {
exports.default = (() => () => {
    const count = 1;
    if (count === 1) {
        return "one";
    }
    return "many";
});
}

// 22:37
(module, exports, require) => {
exports.default = (($splice0) => $splice0()());
}
