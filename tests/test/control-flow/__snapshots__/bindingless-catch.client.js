// 7:26
(module, exports, require) => {
exports.default = (() => () => {
    try {
        throw "boom";
    }
    catch {
        return "caught";
    }
});
}

// 16:45
(module, exports, require) => {
exports.default = (($splice0) => $splice0()());
}
