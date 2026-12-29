// 8:16
(module, exports, require) => {
exports.default = (() => () => {
    const whole = Number.parseInt("42px");
    const based = Number.parseInt("ff", 16);
    const fractional = Number.parseFloat("1.5");
    return <span>{whole + based + fractional + ""}</span>;
});
}

// 16:35
(module, exports, require) => {
exports.default = (($splice0) => ($Parsed => <$Parsed />)($splice0()));
}
