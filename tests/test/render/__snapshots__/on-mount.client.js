// 8:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ createSignal: require("solid-js").createSignal, onMount: require("solid-js").onMount, }));
}

// 31:7
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal, onMount } = $prelude0();
    return () => {
        const [count, setCount] = createSignal(0);
        onMount(() => {
            window.console.log();
            setCount(count() + 1);
        });
        return <p>{"mounted " + count()}</p>;
    };
});
}

// 48:9
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal, onMount } = $prelude0();
    return () => {
        const [said, setSaid] = createSignal("not yet");
        return (<button onclick={() => onMount(() => setSaid("ran"))}>
              {said()}
            </button>);
    };
});
}
