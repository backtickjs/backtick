// 7:58
(module, exports, require) => {
exports.default = (() => (value) => {
    if (value === null) {
        return "-";
    }
    return value;
});
}

// 20:5
(module, exports, require) => {
exports.default = (($splice0, $splice1) => ({
    missing: $splice0()(null),
    present: $splice1()("hi"),
    bare: null,
}));
}
