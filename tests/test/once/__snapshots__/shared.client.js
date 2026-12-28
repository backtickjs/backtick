// 9:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ createRoot: require("solid-js").createRoot, createSignal: require("solid-js").createSignal, }));
}

// 16:15
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal } = $prelude0();
    return createSignal(0);
});
}

// 18:15
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => () => <span>{"count " + $splice0()[0]()}</span>);
}

// 19:14
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1) => () => (<button onclick={() => $splice0()[1]($splice1()[0]() + 1)}>bump</button>));
}

// 23:16
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1, $splice2) => (<div>
    {($Shown => <$Shown />)($splice0())}
    {($Shown => <$Shown />)($splice1())}
    {($Bump => <$Bump />)($splice2())}
  </div>));
}

// 34:22
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0, $splice1, $splice2) => {
    const { createRoot } = $prelude0();
    return createRoot(() => {
        const pair = [$splice1(), $splice2()];
        return pair[0] === pair[1];
    });
});
}
