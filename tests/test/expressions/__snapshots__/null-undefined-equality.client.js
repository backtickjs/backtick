// 6:15
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => require("solid-js"));
}

// 12:22
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => $splice0().createRoot(() => null === null));
}

// 16:22
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => $splice0().createRoot(() => undefined === undefined));
}

// 23:22
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => $splice0().createRoot(() => null !== undefined));
}

// 27:22
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => $splice0().createRoot(() => null === undefined));
}

// 38:22
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1, $splice2, $splice3, $splice4) => $splice0().createRoot(() => {
    const names = ["a"];
    return [
        $splice1() === undefined,
        $splice2() !== null,
        $splice3() === null,
        $splice4() !== undefined,
        names[1] === undefined,
        names[1] !== null,
    ];
}));
}
