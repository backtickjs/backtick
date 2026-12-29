// 7:23
(module, exports, require) => {
exports.default = (() => () => {
    const held = { n: 1, q: "ada" };
    const written = Object.fromEntries(Object.entries(held).map((pair) => [pair[0], JSON.stringify(pair[1])]));
    return written.n + " " + written.q;
});
}

// 16:42
(module, exports, require) => {
exports.default = (($splice0) => $splice0()());
}
