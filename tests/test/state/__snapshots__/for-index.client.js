// 8:15
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => require("solid-js"));
}

// 16:22
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1) => () => {
    const [names, setNames] = $splice0().createSignal(["a", "b", "c"]);
    const rotate = () => {
        const held = names();
        setNames([held[2], held[0], held[1]]);
    };
    return (<div>
      <span onclick={rotate}>rotate</span>
      <div>
        {($Solid => <$Solid.For each={names()}>
          {(name, index) => (<span>{name + " at " + index()}</span>)}
        </$Solid.For>)($splice1())}
      </div>
    </div>);
});
}

// 38:30
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($RotatingRows => <$RotatingRows />)($splice0()));
}

// 60:41
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($RotatingRows => <$RotatingRows />)($splice0()));
}
