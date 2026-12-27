// 5:15
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => require("solid-js"));
}

// 19:14
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1) => () => {
    const [rows, setRows] = $splice0().createSignal([]);
    const add = (row) => {
        setRows([row]);
    };
    const label = (row) => {
        return row.label;
    };
    return (<div>
      <span onclick={() => add({ id: 1, label: "one" })}>add</span>
      <div>
        {($Solid => <$Solid.For each={rows()}>
          {(row) => <span>{label(row)}</span>}
        </$Solid.For>)($splice1())}
      </div>
    </div>);
});
}

// 40:33
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Rows => <$Rows />)($splice0()));
}
