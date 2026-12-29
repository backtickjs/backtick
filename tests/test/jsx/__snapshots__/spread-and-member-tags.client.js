// 9:16
(module, exports, require) => {
exports.default = (() => () => {
    const rest = { title: "spread", "data-kind": "span" };
    return <span {...rest}>styled</span>;
});
}

// 14:19
(module, exports, require) => {
exports.default = (() => () => {
    const Text = {
        Small: (props) => <small>{props.children}</small>,
    };
    return <Text.Small>fine print</Text.Small>;
});
}

// 23:33
(module, exports, require) => {
exports.default = (($splice0) => ($Spread => <$Spread />)($splice0()));
}

// 30:33
(module, exports, require) => {
exports.default = (($splice0) => ($FinePrint => <$FinePrint />)($splice0()));
}
