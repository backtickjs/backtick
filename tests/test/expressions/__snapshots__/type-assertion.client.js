// 15:23
(module, exports, require) => {
exports.default = (($splice0) => () => {
    const page = JSON.parse($splice0());
    return page.rows[0] + " of " + page.count;
});
}

// 22:42
(module, exports, require) => {
exports.default = (($splice0) => $splice0()());
}
