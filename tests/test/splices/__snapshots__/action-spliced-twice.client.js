// 8:13
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => () => {
    window.console.log("logged");
});
}

// 19:20
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1) => (() => {
    $splice0()();
    $splice1()();
    return "logged";
})());
}
