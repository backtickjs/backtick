// 10:15
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => require("solid-js"));
}

// 11:18
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => require("solid-js/web"));
}

// 32:14
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1) => () => {
    const [ids, setIds] = $splice0().createSignal([1, 2, 3]);
    const clear = () => {
        setIds([]);
    };
    return (<>
      <span onclick={clear}>clear</span>
      {($Solid => <$Solid.For each={ids()}>
        {(id) => <span>{"row " + id}</span>}
      </$Solid.For>)($splice1())}
    </>);
});
}

// 48:33
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Rows => <$Rows />)($splice0()));
}

// 92:34
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1, $splice2, $splice3, $splice4) => $splice0().createRoot((dispose) => {
    const parent = document.getElementById($splice1());
    $splice2().insert(parent, $splice3(), parent.querySelector($splice4()));
    return dispose;
}));
}

// 105:18
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Rows => <$Rows />)($splice0()));
}

// 125:18
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Rows => <$Rows />)($splice0()));
}

// 140:18
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Rows => <$Rows />)($splice0()));
}

// 151:18
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Rows => <$Rows />)($splice0()));
}

// 152:18
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Rows => <$Rows />)($splice0()));
}
