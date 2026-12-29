// 11:36
(module, exports, require) => {
exports.default = (() => () => "hi");
}

// 13:25
(module, exports, require) => {
exports.default = (($splice0, $splice1) => () => {
    const stored = $splice0();
    const caught = $splice1()();
    return 1;
});
}

// 20:44
(module, exports, require) => {
exports.default = (($splice0) => $splice0()());
}
