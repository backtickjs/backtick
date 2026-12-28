// 3:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ For: require("solid-js").For, }));
}

// 10:15
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => (props) => <b>{props.n}</b>);
}

// 19:25
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0, $splice1) => {
    const { For } = $prelude0();
    return <For each={[1, 2]}>{(n) => ($Badge => <$Badge n={n}/>)($splice1())}</For>;
});
}
