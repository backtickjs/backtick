// 6:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ createRoot: require("solid-js").createRoot, }));
}

// 16:9
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createRoot } = $prelude0();
    return createRoot(() => {
        const a = 1;
        const key = "dyn";
        const counter = {
            a,
            count: 0,
            [key + "amic"]: true,
            bump() {
                this.count = this.count + 1;
                return this.count;
            },
            get double() {
                return this.count * 2;
            },
            set to(value) {
                this.count = value;
            },
        };
        counter.bump();
        counter.to = 5;
        return [counter.a, counter.dynamic, counter.bump(), counter.double];
    });
});
}

// 46:9
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createRoot } = $prelude0();
    return createRoot(() => {
        const names = ["a"];
        const none = null;
        const o = { inner: { z: 3 } };
        const empty = null;
        return [names?.[0], none?.[0], o?.inner.z, empty?.inner.z];
    });
});
}
