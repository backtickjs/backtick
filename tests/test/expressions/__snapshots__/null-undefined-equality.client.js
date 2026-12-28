// 6:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ createRoot: require("solid-js").createRoot, }));
}

// 13:33
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createRoot } = $prelude0();
    return createRoot(() => null === null);
});
}

// 15:22
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createRoot } = $prelude0();
    return createRoot(() => undefined === undefined);
});
}

// 22:22
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createRoot } = $prelude0();
    return createRoot(() => null !== undefined);
});
}

// 26:22
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createRoot } = $prelude0();
    return createRoot(() => null === undefined);
});
}

// 37:22
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0, $splice1, $splice2, $splice3, $splice4) => {
    const { createRoot } = $prelude0();
    return createRoot(() => {
        const names = ["a"];
        return [
            $splice1() === undefined,
            $splice2() !== null,
            $splice3() === null,
            $splice4() !== undefined,
            names[1] === undefined,
            names[1] !== null,
        ];
    });
});
}
