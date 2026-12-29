// 10:17
(module, exports, require) => {
exports.default = (() => (() => {
    const counter = globalThis;
    counter.scriptRuns = (counter.scriptRuns ?? 0) + 1;
    return "counted";
})());
}

// 16:19
(module, exports, require) => {
exports.default = (($splice0) => <p>{false ? $splice0() : "ok"}</p>);
}
