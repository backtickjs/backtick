// 8:15
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => require("solid-js"));
}

// 31:14
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => (props) => {
    const [shown, setShown] = $splice0().createSignal(false);
    const started = window.setTimeout(() => {
        if (props.again()) {
            setShown(true);
        }
    }, 0);
    return <>{shown() ? <em>shown</em> : <i>waiting</i>}</>;
});
}

// 43:28
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1) => () => {
    const [builds, setBuilds] = $splice0().createSignal(0);
    return (<div>
      <span>{"builds " + builds()}</span>
      <section>
        {($Held => <$Held again={() => {
                setBuilds(builds() + 1);
                return builds() < 5;
            }}/>)($splice1())}
      </section>
    </div>);
});
}

// 63:33
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($ConditionalDrawing => <$ConditionalDrawing />)($splice0()));
}

// 88:49
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($ConditionalDrawing => <$ConditionalDrawing />)($splice0()));
}
