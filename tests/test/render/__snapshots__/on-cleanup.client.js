// 8:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ createMemo: require("solid-js").createMemo, createSignal: require("solid-js").createSignal, onCleanup: require("solid-js").onCleanup, onMount: require("solid-js").onMount, }));
}

// 33:9
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { onCleanup } = $prelude0();
    return () => {
        onCleanup(() => window.console.log());
        return <p>drawn</p>;
    };
});
}

// 47:9
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal, createMemo, onCleanup } = $prelude0();
    return () => {
        const [n, setN] = createSignal(1);
        const doubled = createMemo(() => {
            onCleanup(() => window.console.log());
            return n() * 2;
        });
        return <button onclick={() => setN(n() + 1)}>{doubled()}</button>;
    };
});
}

// 81:9
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal, onMount, onCleanup } = $prelude0();
    return () => {
        const [timer, setTimer] = createSignal(0);
        onMount(() => {
            setTimer(window.setInterval(() => window.console.log(), 5));
        });
        onCleanup(() => window.clearInterval(timer()));
        return <p>ticking</p>;
    };
});
}

// 103:9
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { onCleanup } = $prelude0();
    return () => {
        return (<button onclick={() => onCleanup(() => window.console.log())}>
              press
            </button>);
    };
});
}
