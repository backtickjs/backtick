// 9:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ For: require("solid-js").For, createSignal: require("solid-js").createSignal, }));
}

// 16:31
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0, $splice1, $splice2, $splice3, $splice4) => {
    const { createSignal } = $prelude0();
    return () => {
        const [count, setCount] = createSignal(0);
        const Badge = (props) => <b>{"n " + props.n}</b>;
        return (<div>
      {$splice1(count, Badge)}
      {$splice2(count, Badge)()}
      {$splice3(count, Badge)}
      {$splice4(count, Badge)}
      <button onclick={() => setCount(count() + 1)}>more</button>
    </div>);
    };
});
}

// 22:10
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($capture0, $capture1) => <$capture0 n={$capture1()}/>);
}

// 23:10
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $capture1, $capture2) => () => {
    const skipped = 10;
    return $splice0($capture1, $capture2);
});
}

// 25:18
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($capture0, $capture1) => <$capture0 n={$capture1() + 100}/>);
}

// 27:10
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $capture1, $capture2) => <section>{$splice0($capture1, $capture2)}</section>);
}

// 27:25
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($capture0, $capture1) => <$capture0 n={$capture1() + 1000}/>);
}

// 29:11
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0, $capture1, $capture2) => {
    const { For } = $prelude0();
    return (<For each={[1, 2]}>{(m) => <$capture1 n={m * $capture2()}/>}</For>);
});
}

// 42:5
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($ScriptBoundTagCapture => <$ScriptBoundTagCapture />)($splice0()));
}

// 49:28
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($ScriptBoundTagCapture => <$ScriptBoundTagCapture />)($splice0()));
}
