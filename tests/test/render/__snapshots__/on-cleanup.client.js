// 8:15
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => require("solid-js"));
}

// 31:9
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => () => {
    $splice0().onCleanup(() => window.console.log());
    return <p>drawn</p>;
});
}

// 45:9
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1, $splice2) => () => {
    const [n, setN] = $splice0().createSignal(1);
    const doubled = $splice1().createMemo(() => {
        $splice2().onCleanup(() => window.console.log());
        return n() * 2;
    });
    return <button onclick={() => setN(n() + 1)}>{doubled()}</button>;
});
}

// 79:9
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1, $splice2) => () => {
    const [timer, setTimer] = $splice0().createSignal(0);
    $splice1().onMount(() => {
        setTimer(window.setInterval(() => window.console.log(), 5));
    });
    $splice2().onCleanup(() => window.clearInterval(timer()));
    return <p>ticking</p>;
});
}

// 101:9
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => () => {
    return (<button onclick={() => $splice0().onCleanup(() => window.console.log())}>
              press
            </button>);
});
}
