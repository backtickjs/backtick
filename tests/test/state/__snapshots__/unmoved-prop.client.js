// 8:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ For: require("solid-js").For, createSelector: require("solid-js").createSelector, createSignal: require("solid-js").createSignal, }));
}

// 16:24
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal, createSelector, For } = $prelude0();
    return () => {
        const [selected, setSelected] = createSignal(0);
        const isSelected = createSelector(selected);
        return (<div>
      <span onclick={() => setSelected(1)}>select</span>
      <div>
        <For each={[0, 1, 2]}>
          {(id) => (<a href={isSelected(id) ? "#open" : "#closed"}>{"row " + id}</a>)}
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
exports.default = (($splice0) => ($SelectableRows => <$SelectableRows />)($splice0()));
}

// 76:43
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($SelectableRows => <$SelectableRows />)($splice0()));
}
