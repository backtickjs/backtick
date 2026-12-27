// 8:15
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => require("solid-js"));
}

// 14:24
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1, $splice2) => () => {
    const [selected, setSelected] = $splice0().createSignal(0);
    const isSelected = $splice1().createSelector(selected);
    return (<div>
      <span onclick={() => setSelected(1)}>select</span>
      <div>
        {($Solid => <$Solid.For each={[0, 1, 2]}>
          {(id) => (<a href={isSelected(id) ? "#open" : "#closed"}>{"row " + id}</a>)}
        </$Solid.For>)($splice2())}
      </div>
    </div>);
});
}

// 38:30
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($SelectableRows => <$SelectableRows />)($splice0()));
}

// 74:43
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($SelectableRows => <$SelectableRows />)($splice0()));
}
