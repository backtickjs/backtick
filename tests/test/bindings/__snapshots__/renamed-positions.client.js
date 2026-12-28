// 6:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ createRoot: require("solid-js").createRoot, }));
}

// 17:9
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createRoot } = $prelude0();
    return createRoot(() => {
        const x = 1;
        const both = { x, Math };
        return [both.x, both.Math.max(2, 3)];
    });
});
}

// 30:9
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createRoot } = $prelude0();
    return createRoot(() => {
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
    });
});
}

// 49:9
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createRoot } = $prelude0();
    return createRoot(() => {
        const game = { imps: [{ x: 1 }] };
        const first = game.imps[0];
        return first.x;
    });
});
}
