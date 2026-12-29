// 3:12
(module, exports, require) => {
exports.default = (() => ({ createSignal: require("solid-js").createSignal, }));
}

// 19:16
(module, exports, require) => {
exports.default = (($prelude0, $splice1, $splice2) => {
    const { createSignal } = $prelude0();
    return () => {
        const [held, setHeld] = createSignal($splice1());
        setHeld($splice2());
    };
});
}
