// 8:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ render: require("solid-js/web").render, }));
}

// 14:25
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => <p>{$splice0()}</p>);
}

// 28:5
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0, $splice1, $splice2) => {
    const { render } = $prelude0();
    return render(() => $splice1(), document.getElementById($splice2()));
});
}

// 40:30
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => <p>first</p>);
}

// 41:31
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => <p>second</p>);
}
