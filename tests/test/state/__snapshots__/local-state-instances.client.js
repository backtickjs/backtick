// 8:15
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => require("solid-js"));
}

// 12:20
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => () => {
    const [size, setSize] = $splice0().createSignal(16);
    return (<span style={"font-size: " + size() + "px"} onclick={() => {
            setSize(size() + 1);
        }}>
      press
    </span>);
});
}

// 26:19
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1) => (<div>
    {($OwnCounter => <$OwnCounter />)($splice0())}
    {($OwnCounter => <$OwnCounter />)($splice1())}
  </div>));
}
