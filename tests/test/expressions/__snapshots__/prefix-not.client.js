// 10:5
(module, exports, require) => {
exports.default = (() => (ready, count) => {
    if (!ready) {
        return "waiting";
    }
    return !(count > 3) ? "room left" : "full";
});
}
