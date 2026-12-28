// 8:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ createMemo: require("solid-js").createMemo, createSignal: require("solid-js").createSignal, }));
}

// 33:9
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal, createMemo } = $prelude0();
    return () => {
        const [n, setN] = createSignal(1);
        const size = createMemo(() => ({ isBig: n() > 2, n: n() }), undefined, { equals: (previous, next) => previous.isBig === next.isBig });
        const label = () => {
            window.console.log();
            return size().isBig ? "big" : "small";
        };
        return (<div>
              <button onclick={() => setN(n() + 1)}>add</button>
              <p>{label()}</p>
            </div>);
    };
});
}

// 67:9
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal } = $prelude0();
    return () => {
        const [point, setPoint] = createSignal({ x: 1 }, { equals: (previous, next) => previous.x === next.x });
        const label = () => {
            window.console.log();
            return "x " + point().x;
        };
        return (<div>
              <button onclick={() => setPoint({ x: point().x })}>same</button>
              <p>{label()}</p>
            </div>);
    };
});
}

// 92:9
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal } = $prelude0();
    return () => {
        const [n, setN] = createSignal(1, {
            equals: (previous, next) => {
                window.console.log(previous, next);
                return previous === next;
            },
        });
        return <button onclick={() => setN(2)}>{"n " + n()}</button>;
    };
});
}

// 111:9
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal } = $prelude0();
    return () => {
        const [n, setN] = createSignal(1);
        const label = () => {
            window.console.log();
            return "n " + n();
        };
        return (<div>
              <button onclick={() => setN(1)}>same</button>
              <p>{label()}</p>
            </div>);
    };
});
}

// 133:9
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal } = $prelude0();
    return () => {
        const [point, setPoint] = createSignal({ x: 1 });
        const label = () => {
            window.console.log();
            return "x " + point().x;
        };
        return (<div>
              <button onclick={() => setPoint({ x: point().x })}>same</button>
              <p>{label()}</p>
            </div>);
    };
});
}
