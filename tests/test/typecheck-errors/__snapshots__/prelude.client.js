// 5:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ createSignal: require("solid-js").createSignal, Button: require("acme-ui").Button, nope: require("solid-js").nope, missing: require("not-installed").default ?? require("not-installed"), }));
}

// 14:30
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal } = $prelude0();
    return () => {
        const [, setCount] = createSignal(0);
        setCount("1");
    };
});
}

// 20:26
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

// 28:28
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { JSX } = $prelude0();
    return JSX;
});
}

// 31:28
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => createEffect(() => { }));
}

// 36:21
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { nope, missing } = $prelude0();
    return [nope, missing];
});
}
