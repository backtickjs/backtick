// 11:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ createSignal: require("solid-js").createSignal, Acme: require("acme-ui"), Button: require("acme-ui").Button, }));
}

// 20:17
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal, Button } = $prelude0();
    return (props) => {
        const [count, setCount] = createSignal(0);
        return (<Button variant="primary" onClick={() => setCount(count() + 1)}>
      {props.children} {count()}
    </Button>);
    };
});
}

// 30:36
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Counter => <$Counter>Pressed</$Counter>)($splice0()));
}

// 35:33
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1) => ($Counter => <$Counter>{$splice1()}</$Counter>)($splice0()));
}

// 44:7
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ((createSignal) => $splice0(createSignal))("own "));
}

// 44:39
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0, $capture1) => {
    const { Acme } = $prelude0();
    return $capture1 + typeof Acme.Button;
});
}

// 53:19
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0, $splice1) => {
    const { Button } = $prelude0();
    return [typeof Button, $splice1()];
});
}

// 73:26
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => 1);
}

// 75:22
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { Acme } = $prelude0();
    return Acme;
});
}
