// 5:15
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => require("solid-js"));
}

// 12:17
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => (label) => {
    return { label: $splice0().createSignal(label) };
});
}

// 16:10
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
