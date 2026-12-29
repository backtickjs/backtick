// 7:24
(module, exports, require) => {
exports.default = (() => () => {
    let i = 0;
    let seen = "";
    for (; i < 3;) {
        seen = seen + i;
        i = i + 1;
    }
    return seen;
});
}

// 18:43
(module, exports, require) => {
exports.default = (($splice0) => $splice0()());
}
