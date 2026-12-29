// 8:12
(module, exports, require) => {
exports.default = (() => ({ createSignal: require("solid-js").createSignal, }));
}

// 14:10
(module, exports, require) => {
exports.default = (($splice0) => <span>{$splice0()}</span>);
}

// 20:17
(module, exports, require) => {
exports.default = (($prelude0, $splice1) => {
    const { createSignal } = $prelude0();
    return () => {
        const [count, setCount] = createSignal(0);
        return (<div>
      <button onclick={() => setCount(count() + 1)}>add</button>
      {$splice1(count)}
    </div>);
    };
});
}

// 25:24
(module, exports, require) => {
exports.default = (($capture0) => "Count: " + $capture0());
}

// 32:31
(module, exports, require) => {
exports.default = (($splice0) => ($Counter => <$Counter />)($splice0()));
}
