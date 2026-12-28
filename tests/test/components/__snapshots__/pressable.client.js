// 9:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ createSignal: require("solid-js").createSignal, }));
}

// 19:13
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal } = $prelude0();
    return () => {
        const [count, setCount] = createSignal(0);
        return (<button id="row" style="display: flex; gap: 8px" onclick={() => setCount(count() + 1)}>
      <span style="font-weight: 700">{count() > 0 ? "☑" : "☐"}</span>
      <span>{"pressed " + count() + " times"}</span>
    </button>);
    };
});
}

// 35:33
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Row => <$Row />)($splice0()));
}

// 41:33
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Row => <$Row />)($splice0()));
}

// 48:34
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Row => <$Row />)($splice0()));
}
