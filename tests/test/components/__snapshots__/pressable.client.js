// 16:13
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => () => {
    const [count, setCount] = $splice0()(0);
    return (<button id="row" style="display: flex; gap: 8px" onclick={() => setCount(count() + 1)}>
      <span style="font-weight: 700">{count() > 0 ? "☑" : "☐"}</span>
      <span>{"pressed " + count() + " times"}</span>
    </button>);
});
}

// 32:33
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Row => <$Row />)($splice0()));
}

// 38:33
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Row => <$Row />)($splice0()));
}

// 45:34
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Row => <$Row />)($splice0()));
}
