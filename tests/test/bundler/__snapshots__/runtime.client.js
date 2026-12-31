// 13:12
(module, exports, require) => {
exports.default = (() => ({ answer: require("app").answer, }));
}

// 42:35
(module, exports, require) => {
exports.default = (($prelude0) => {
    const { answer } = $prelude0();
    return answer + 1;
});
}

// 45:7
(module, exports, require) => {
exports.default = (($splice0) => $splice0().load("https://app.example/screen"));
}

// 55:34
(module, exports, require) => {
exports.default = (($splice0) => $splice0());
}

// 57:34
(module, exports, require) => {
exports.default = (($splice0, $splice1) => $splice0().exec($splice1()));
}

// 62:40
(module, exports, require) => {
exports.default = (() => 1);
}
