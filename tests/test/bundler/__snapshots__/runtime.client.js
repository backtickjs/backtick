// 13:12
(module, exports, require) => {
exports.default = (() => ({ answer: require("app").answer, }));
}

// 53:35
(module, exports, require) => {
exports.default = (($prelude0) => {
    const { answer } = $prelude0();
    return answer + 1;
});
}

// 56:7
(module, exports, require) => {
exports.default = (($splice0) => $splice0().load("https://app.example/screen"));
}

// 66:34
(module, exports, require) => {
exports.default = (($splice0) => $splice0());
}

// 68:34
(module, exports, require) => {
exports.default = (($splice0, $splice1) => $splice0().exec($splice1()));
}

// 73:33
(module, exports, require) => {
exports.default = (($splice0) => () => $splice0());
}

// 81:40
(module, exports, require) => {
exports.default = (() => 1);
}
