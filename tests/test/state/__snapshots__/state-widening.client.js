// 5:12
(module, exports, require) => {
exports.default = (() => ({ createSignal: require("solid-js").createSignal, }));
}

// 26:17
(module, exports, require) => {
exports.default = (($prelude0, $splice1, $splice2) => {
    const { createSignal } = $prelude0();
    return () => {
        const [flag, setFlag] = createSignal(true);
        const [tone, setTone] = createSignal($splice1());
        const [step, setStep] = createSignal(() => 0);
        return (<span onclick={() => {
                setFlag(false);
                setTone($splice2());
                setStep(() => () => 1);
            }}>
      {flag() + " " + tone() + " " + step()()}
    </span>);
    };
});
}

// 44:36
(module, exports, require) => {
exports.default = (($splice0) => ($Widened => <$Widened />)($splice0()));
}
