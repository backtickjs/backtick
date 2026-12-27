// 9:15
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => require("solid-js"));
}

// 21:21
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1, $splice2) => (props) => {
    const [items, setItems] = $splice0().createSignal([]);
    const started = window.setTimeout(() => {
        if (props.more()) {
            setItems($splice1());
        }
    }, 0);
    return (($Solid => <$Solid.For each={items()}>{(item) => <em>{item}</em>}</$Solid.For>)($splice2()));
});
}

// 35:23
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1) => () => {
    const [asked, setAsked] = $splice0().createSignal(0);
    return (<div>
      <span>{"asked " + asked()}</span>
      {($WaitingList => <$WaitingList more={() => {
                setAsked(asked() + 1);
                return asked() < 5;
            }}/>)($splice1())}
    </div>);
});
}

// 52:42
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($ForBuildsOnce => <$ForBuildsOnce />)($splice0()));
}

// 59:55
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($ForBuildsOnce => <$ForBuildsOnce />)($splice0()));
}
