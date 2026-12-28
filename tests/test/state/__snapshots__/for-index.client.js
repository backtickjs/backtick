// 8:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ For: require("solid-js").For, createSignal: require("solid-js").createSignal, }));
}

// 18:22
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal, For } = $prelude0();
    return () => {
        const [names, setNames] = createSignal(["a", "b", "c"]);
        const rotate = () => {
            const held = names();
            setNames([held[2], held[0], held[1]]);
        };
        return (<div>
      <span onclick={rotate}>rotate</span>
      <div>
        <For each={names()}>
          {(name, index) => (<span>{name + " at " + index()}</span>)}
        </For>
      </div>
    </div>);
    };
});
}

// 40:30
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($RotatingRows => <$RotatingRows />)($splice0()));
}

// 62:41
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($RotatingRows => <$RotatingRows />)($splice0()));
}
