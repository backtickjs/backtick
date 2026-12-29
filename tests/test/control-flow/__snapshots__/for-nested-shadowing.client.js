// 8:28
(module, exports, require) => {
exports.default = (() => () => {
    let out = "";
    for (let i = 0; i < 2; i = i + 1) {
        const i = "-";
        for (let j = 0; j < 2; j = j + 1) {
            out = out + i + j;
        }
    }
    return out;
});
}

// 20:47
(module, exports, require) => {
exports.default = (($splice0) => $splice0()());
}
