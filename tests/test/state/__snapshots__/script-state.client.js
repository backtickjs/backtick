// 5:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ createSignal: require("solid-js").createSignal, }));
}

// 14:17
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal } = $prelude0();
    return (label) => {
        return { label: createSignal(label) };
    };
});
}

// 18:10
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1) => (<span style="font-size: 16px" onclick={() => {
        const row = $splice0()("one");
        row.label[1](row.label[0]() + " !!!");
    }}>
      {$splice1()("one").label[0]()}
    </span>));
}
