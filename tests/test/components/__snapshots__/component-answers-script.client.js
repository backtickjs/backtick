// 5:12
(module, exports, require) => {
exports.default = (() => ({ createSignal: require("solid-js").createSignal, }));
}

// 16:17
(module, exports, require) => {
exports.default = (($prelude0) => {
    const { createSignal } = $prelude0();
    return () => {
        const [n, setN] = createSignal(2);
        return <em>{n()}</em>;
    };
});
}

// 22:10
(module, exports, require) => {
exports.default = (($splice0) => ($Counter => <$Counter />)($splice0()));
}

// 29:5
(module, exports, require) => {
exports.default = (($splice0) => <div>{$splice0()}</div>);
}
