// 7:12
(module, exports, require) => {
exports.default = (() => ({ createRoot: require("solid-js").createRoot, geometry: require("app").geometry, }));
}

// 15:18
(module, exports, require) => {
exports.default = (($prelude0) => {
    const { createRoot, geometry } = $prelude0();
    return createRoot(() => new geometry.Circle(2).diameter);
});
}
