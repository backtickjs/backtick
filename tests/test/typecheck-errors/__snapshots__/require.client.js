// 5:15
(module, exports, require) => {
exports.default = (() => require("react"));
}

// 8:24
(module, exports, require) => {
exports.default = (() => require("not-installed"));
}

// 11:25
(module, exports, require) => {
exports.default = (($splice0) => $splice0().nope);
}
