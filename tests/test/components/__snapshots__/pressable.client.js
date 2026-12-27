// 9:15
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => require("solid-js"));
}

// 17:13
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => () => {
    const [count, setCount] = $splice0().createSignal(0);
    return (<button id="row" style="display: flex; gap: 8px" onclick={() => setCount(count() + 1)}>
      <span style="font-weight: 700">{count() > 0 ? "☑" : "☐"}</span>
      <span>{"pressed " + count() + " times"}</span>
    </button>);
});
}

// 33:33
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Row => <$Row />)($splice0()));
}

// 39:33
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Row => <$Row />)($splice0()));
}

// 46:34
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Row => <$Row />)($splice0()));
}
