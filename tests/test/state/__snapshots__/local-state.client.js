// 8:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ createSignal: require("solid-js").createSignal, }));
}

// 16:17
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal } = $prelude0();
    return () => {
        const [size, setSize] = createSignal(16);
        return (<span style={"font-size: " + size() + "px"} onclick={() => {
                setSize(size() + 1);
            }}>
      press
    </span>);
    };
});
}

// 32:30
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Stepper => <$Stepper />)($splice0()));
}

// 37:30
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Stepper => <$Stepper />)($splice0()));
}

// 43:30
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Stepper => <$Stepper />)($splice0()));
}

// 53:30
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Stepper => <$Stepper />)($splice0()));
}

// 66:36
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Stepper => <$Stepper />)($splice0()));
}
