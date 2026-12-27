// 5:15
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => require("solid-js"));
}

// 27:5
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1, $splice2) => (<div>
        {($Solid => <$Solid.For each={$splice1()}>
          {(row) => $splice2(row)}
        </$Solid.For>)($splice0())}
      </div>));
}

// 30:31
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($capture0) => <span>{"row " + $capture0}</span>);
}
