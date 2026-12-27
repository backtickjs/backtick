// 8:15
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => require("solid-js"));
}

// 29:7
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1) => () => {
    const [count, setCount] = $splice0().createSignal(0);
    $splice1().onMount(() => {
        window.console.log();
        setCount(count() + 1);
    });
    return <p>{"mounted " + count()}</p>;
});
}

// 46:9
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1) => () => {
    const [said, setSaid] = $splice0().createSignal("not yet");
    return (<button onclick={() => $splice1().onMount(() => setSaid("ran"))}>
              {said()}
            </button>);
});
}
