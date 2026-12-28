// 8:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ createMemo: require("solid-js").createMemo, createSignal: require("solid-js").createSignal, }));
}

// 31:9
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal, createMemo } = $prelude0();
    return () => {
        const [n, setN] = createSignal(1);
        const doubled = createMemo(() => {
            window.console.log();
            return n() * 2;
        });
        return (<div>
              <button onclick={() => setN(n() + 1)}>add</button>
              <p>{"a " + doubled()}</p>
              <p>{"b " + doubled()}</p>
              <p>{"c " + doubled()}</p>
            </div>);
    };
});
}

// 59:9
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal, createMemo } = $prelude0();
    return () => {
        const [n, setN] = createSignal(1);
        const isBig = createMemo(() => n() > 2);
        const label = () => {
            window.console.log();
            return isBig() ? "big" : "small";
        };
        return (<div>
              <button onclick={() => setN(n() + 1)}>add</button>
              <p>{label()}</p>
            </div>);
    };
});
}
