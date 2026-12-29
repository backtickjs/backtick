// 7:12
(module, exports, require) => {
exports.default = (() => ({ createRoot: require("solid-js").createRoot, }));
}

// 17:10
(module, exports, require) => {
exports.default = (() => "default");
}

// 20:15
(module, exports, require) => {
exports.default = (($splice0) => ({ fallback: $splice0() }));
}

// 21:15
(module, exports, require) => {
exports.default = (($splice0, $splice1) => [$splice0(), $splice1()]);
}

// 26:34
(module, exports, require) => {
exports.default = (($prelude0, $splice1) => {
    const { createRoot } = $prelude0();
    return createRoot(() => $splice1());
});
}
