// 7:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ onMount: require("solid-js").onMount, }));
}

// 22:10
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1) => () => <button ref={$splice0()}>{$splice1()}</button>);
}

// 34:36
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { onMount } = $prelude0();
    return (el) => onMount(() => el.focus());
});
}
