// 9:15
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => require("solid-js"));
}

// 13:15
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => (props) => <b>{"badge " + props.n}</b>);
}

// 15:16
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1, $splice2) => () => {
    const [scale, setScale] = $splice0().createSignal(1);
    return (<div>
      {($Solid => <$Solid.For each={[1, 2]}>{(n) => ($Badge => <$Badge n={n * scale()}/>)($splice2())}</$Solid.For>)($splice1())}
      <button onclick={() => setScale(scale() * 2)}>double</button>
    </div>);
});
}

// 26:47
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Badges => <$Badges />)($splice0()));
}

// 31:33
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Badges => <$Badges />)($splice0()));
}
