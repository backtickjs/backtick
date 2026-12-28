// 10:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ createSignal: require("solid-js").createSignal, }));
}

// 19:3
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1, $splice2) => (<span style={"font-size: " + $splice0()[0]() + "px"} onclick={() => {
        $splice1()[1]($splice2()[0]() + 1);
    }}>
      press
    </span>));
}

// 30:22
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0, $splice1, $splice2) => {
    const { createSignal } = $prelude0();
    return () => {
        const size = createSignal(16);
        return (<div>
      {$splice1(size)}
      {$splice2(size)}
    </div>);
    };
});
}

// 34:32
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($capture0) => $capture0);
}

// 35:32
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($capture0) => $capture0);
}

// 42:30
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($SharingPanel => <$SharingPanel />)($splice0()));
}

// 56:41
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($SharingPanel => <$SharingPanel />)($splice0()));
}
