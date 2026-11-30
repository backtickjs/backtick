// 11:36
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => () => "hi");
}

// 17:5
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1) => (() => {
    const stored = $splice0();
    const caught = $splice1()();
    return 1;
})());
}
