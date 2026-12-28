// 8:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ For: require("solid-js").For, createSignal: require("solid-js").createSignal, }));
}

// 15:23
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal, For } = $prelude0();
    return () => {
        const [ids, setIds] = createSignal([1, 2, 3]);
        const swap = () => {
            const held = ids();
            setIds(held.with(0, held[2]).with(2, held[0]));
        };
        const drop = () => {
            setIds(ids().filter((id) => id !== 2));
        };
        return (<div>
      <span onclick={swap}>swap</span>
      <span onclick={drop}>drop</span>
      <div>
        <For each={ids()}>{(id) => <span>{"row " + id}</span>}</For>
      </div>
    </div>);
    };
});
}

// 42:30
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($SwappableRows => <$SwappableRows />)($splice0()));
}

// 55:30
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($SwappableRows => <$SwappableRows />)($splice0()));
}

// 67:42
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($SwappableRows => <$SwappableRows />)($splice0()));
}
