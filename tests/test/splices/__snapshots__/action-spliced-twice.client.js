// 8:13
(module, exports, require) => {
exports.default = (() => () => {
    window.console.log("logged");
});
}

// 12:18
(module, exports, require) => {
exports.default = (($splice0, $splice1) => () => {
    $splice0()();
    $splice1()();
    return "logged";
});
}

// 25:20
(module, exports, require) => {
exports.default = (($splice0) => $splice0()());
}
