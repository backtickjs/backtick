// 5:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ For: require("solid-js").For, }));
}

// 29:5
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0, $splice1, $splice2) => {
    const { For } = $prelude0();
    return (<div>
        <For each={$splice1()}>
          {(row) => $splice2(row)}
        </For>
      </div>);
});
}

// 32:31
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($capture0) => <span>{"row " + $capture0}</span>);
}
