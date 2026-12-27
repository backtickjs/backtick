// 9:15
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => require("solid-js"));
}

// 10:14
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => require("acme-ui"));
}

// 14:17
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1) => () => {
    const [count, setCount] = $splice0().createSignal(0);
    return (($Acme => <$Acme.Button variant="primary" icon={<b>+</b>} onClick={() => setCount(count() + 1)}>
      <span>{"Pressed " + count() + " times"}</span>
    </$Acme.Button>)($splice1()));
});
}

// 28:29
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => (($Acme => <$Acme.Button variant="large" onClick={() => { }}>
    Save
  </$Acme.Button>)($splice0())));
}

// 36:24
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => (($Acme => <$Acme.Link />)($splice0())));
}

// 42:45
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Counter => <$Counter />)($splice0()));
}

// 47:33
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Counter => <$Counter />)($splice0()));
}
