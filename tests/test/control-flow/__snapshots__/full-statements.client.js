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
        {
            var late = 1;
        }
        let total = 0;
        for (var i = 0; i < 3; i = i + 1) {
            total = total + i;
        }
        return late + " " + total + " " + i;
    });
});
}

// 34:9
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createRoot } = $prelude0();
    return createRoot(() => {
        let x;
        const a = 1, b = 2;
        return [x, a + b];
    });
});
}

// 48:9
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createRoot } = $prelude0();
    return createRoot(() => {
        const seen = [];
        outer: for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                if (j === 1)
                    continue outer;
                if (i === 2)
                    break outer;
                seen.push(i + ":" + j);
            }
        }
        return seen;
    });
});
}

// 67:9
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createRoot } = $prelude0();
    return createRoot(() => {
        const log = [];
        const run = (fail) => {
            try {
                if (fail)
                    throw new Error("no");
                log.push("tried");
            }
            catch (error) {
                log.push("caught");
            }
            finally {
                log.push("finally");
            }
        };
        run(false);
        run(true);
        const overridden = (() => {
            try {
                return 1;
            }
            finally {
                return 2;
            }
        })();
        return [log, overridden];
    });
});
}

// 98:9
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createRoot } = $prelude0();
    return createRoot(() => {
        try {
            throw new Error("boom");
        }
        catch ({ message }) {
            return message;
        }
    });
});
}
