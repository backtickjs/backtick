// 8:30
(module, exports, require) => {
exports.default = (() => (() => {
    window.console.log("logged");
})());
}

// 13:27
(module, exports, require) => {
exports.default = (() => window.console.log("logged"));
}

// 15:23
(module, exports, require) => {
exports.default = (() => () => {
    window.console.log("logged");
});
}

// 19:23
(module, exports, require) => {
exports.default = (($splice0) => () => {
    $splice0()();
});
}

// 25:23
(module, exports, require) => {
exports.default = (() => (() => {
    throw new Error("thrown");
})());
}

// 30:24
(module, exports, require) => {
exports.default = (() => undefined);
}

// 31:23
(module, exports, require) => {
exports.default = (() => JSON.parse("{}"));
}
