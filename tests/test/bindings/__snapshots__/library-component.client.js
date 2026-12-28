// 9:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ createSignal: require("solid-js").createSignal, Acme: require("acme-ui"), Button: require("acme-ui").Button, }));
}

// 17:17
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal, Button } = $prelude0();
    return () => {
        const [count, setCount] = createSignal(0);
        return (<Button variant="primary" icon={<b>+</b>} onClick={() => setCount(count() + 1)}>
      <span>{"Pressed " + count() + " times"}</span>
    </Button>);
    };
});
}

// 31:29
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { Button } = $prelude0();
    return (<Button variant="large" onClick={() => { }}>
    Save
  </Button>);
});
}

// 39:24
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { Acme } = $prelude0();
    return (<Acme.Link />);
});
}

// 45:45
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Counter => <$Counter />)($splice0()));
}

// 50:33
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Counter => <$Counter />)($splice0()));
}
