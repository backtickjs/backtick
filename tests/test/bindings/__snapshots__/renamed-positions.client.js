// 6:15
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => require("solid-js"));
}

// 15:9
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => $splice0().createRoot(() => {
    const x = 1;
    const both = { x, Math };
    return [both.x, both.Math.max(2, 3)];
}));
}

// 28:9
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => $splice0().createRoot(() => {
    const start = { n: 1 };
    const copy = { n: start.n + 1 };
    class Base {
        twice() {
            return copy.n * 2;
        }
    }
    class Child extends Base {
    }
    return [copy.n, new Child().twice()];
}));
}

// 47:9
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => $splice0().createRoot(() => {
    const game = { imps: [{ x: 1 }] };
    const first = game.imps[0];
    return first.x;
}));
}
