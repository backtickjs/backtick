// 8:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ createSignal: require("solid-js").createSignal, }));
}

// 33:14
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal } = $prelude0();
    return (props) => {
        const [shown, setShown] = createSignal(false);
        const started = window.setTimeout(() => {
            if (props.again()) {
                setShown(true);
            }
        }, 0);
        return <>{shown() ? <em>shown</em> : <i>waiting</i>}</>;
    };
});
}

// 45:28
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0, $splice1) => {
    const { createSignal } = $prelude0();
    return () => {
        const [builds, setBuilds] = createSignal(0);
        return (<div>
      <span>{"builds " + builds()}</span>
      <section>
        {($Held => <$Held again={() => {
                    setBuilds(builds() + 1);
                    return builds() < 5;
                }}/>)($splice1())}
      </section>
    </div>);
    };
});
}

// 65:33
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($ConditionalDrawing => <$ConditionalDrawing />)($splice0()));
}

// 90:49
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($ConditionalDrawing => <$ConditionalDrawing />)($splice0()));
}
