// 6:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ For: require("solid-js").For, createSignal: require("solid-js").createSignal, }));
}

// 15:17
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => (n) => n * 2);
}

// 16:14
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => (n) => (m) => n + m);
}

// 19:10
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => <h2>{$splice0().title}</h2>);
}

// 22:16
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => "shared");
}

// 24:20
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0, $splice1, $splice2, $splice3, $splice4, $splice5, $splice6) => {
    const { createSignal, For } = $prelude0();
    return () => {
        const [count, setCount] = createSignal(1);
        const rows = [1, 2, 3];
        const total = count() + $splice1(rows);
        return (<section>
      {$splice2(rows)}
      {$splice3(rows)}
      <p>{$splice4(rows)(count())}</p>
      <p>{$splice5(rows)(1)(2)}</p>
      <p>{$splice6(rows)}</p>
      <p>{total}</p>
      <ul>
        <For each={rows}>{(row) => <li>{row + count()}</li>}</For>
      </ul>
    </section>);
    };
});
}

// 27:29
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($capture0) => $capture0.length);
}

// 49:14
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => $splice0()(1));
}

// 50:14
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1) => $splice0()(1)(2) + $splice1().length);
}

// 51:14
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => $splice0());
}
