// 9:15
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => require("solid-js"));
}

// 14:31
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1, $splice2, $splice3, $splice4) => () => {
    const [count, setCount] = $splice0().createSignal(0);
    const Badge = (props) => <b>{"n " + props.n}</b>;
    return (<div>
      {$splice1(count, Badge)}
      {$splice2(count, Badge)()}
      {$splice3(count, Badge)}
      {$splice4(count, Badge)}
      <button onclick={() => setCount(count() + 1)}>more</button>
    </div>);
});
}

// 20:10
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($capture0, $capture1) => <$capture0 n={$capture1()}/>);
}

// 21:10
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $capture1, $capture2) => () => {
    const skipped = 10;
    return $splice0($capture1, $capture2);
});
}

// 23:18
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($capture0, $capture1) => <$capture0 n={$capture1() + 100}/>);
}

// 25:10
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $capture1, $capture2) => <section>{$splice0($capture1, $capture2)}</section>);
}

// 25:25
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($capture0, $capture1) => <$capture0 n={$capture1() + 1000}/>);
}

// 27:11
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $capture1, $capture2) => (($Solid => <$Solid.For each={[1, 2]}>
            {(m) => <$capture1 n={m * $capture2()}/>}
          </$Solid.For>)($splice0($capture1, $capture2))));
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
