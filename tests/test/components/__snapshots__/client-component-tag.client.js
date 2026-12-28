// 9:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ For: require("solid-js").For, createSignal: require("solid-js").createSignal, }));
}

// 15:15
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => (props) => <b>{"badge " + props.n}</b>);
}

// 17:16
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0, $splice1) => {
    const { createSignal, For } = $prelude0();
    return () => {
        const [scale, setScale] = createSignal(1);
        return (<div>
      <For each={[1, 2]}>{(n) => ($Badge => <$Badge n={n * scale()}/>)($splice1())}</For>
      <button onclick={() => setScale(scale() * 2)}>double</button>
    </div>);
    };
});
}

// 28:47
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Badges => <$Badges />)($splice0()));
}

// 33:33
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Badges => <$Badges />)($splice0()));
}
