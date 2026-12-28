// 7:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ createSignal: require("solid-js").createSignal, }));
}

// 16:10
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0, $splice1) => {
    const { createSignal } = $prelude0();
    return (() => {
        const [shown, setShown] = createSignal(false);
        const started = window.setTimeout(() => {
            if ($splice1()()) {
                setShown(true);
            }
        }, 0);
        const read = shown();
        return <em>{"read " + read}</em>;
    })();
});
}

// 30:14
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0, $splice1) => {
    const { createSignal } = $prelude0();
    return (() => {
        const [builds, setBuilds] = createSignal(0);
        return (<div>
      <span>{"builds " + builds()}</span>
      <section>{$splice1(builds, setBuilds)}</section>
    </div>);
    })();
});
}

// 38:20
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($capture0, $capture1) => () => {
    $capture0($capture1() + 1);
    return $capture1() < 5;
});
}
