// 9:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ For: require("solid-js").For, createSignal: require("solid-js").createSignal, }));
}

// 23:21
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0, $splice1) => {
    const { createSignal, For } = $prelude0();
    return (props) => {
        const [items, setItems] = createSignal([]);
        const started = window.setTimeout(() => {
            if (props.more()) {
                setItems($splice1());
            }
        }, 0);
        return <For each={items()}>{(item) => <em>{item}</em>}</For>;
    };
});
}

// 35:23
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0, $splice1) => {
    const { createSignal } = $prelude0();
    return () => {
        const [asked, setAsked] = createSignal(0);
        return (<div>
      <span>{"asked " + asked()}</span>
      {($WaitingList => <$WaitingList more={() => {
                    setAsked(asked() + 1);
                    return asked() < 5;
                }}/>)($splice1())}
    </div>);
    };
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
