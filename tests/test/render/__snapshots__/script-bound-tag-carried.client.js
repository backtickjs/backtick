// 11:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ createSignal: require("solid-js").createSignal, }));
}

// 18:19
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => () => {
    const Badge = (p) => <i>{"panel " + p.n}</i>;
    return (<section>
        <Badge n={0}/>
        {$splice0().body}
      </section>);
});
}

// 27:10
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Section => <$Section />)($splice0()));
}

// 34:31
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0, $splice1) => {
    const { createSignal } = $prelude0();
    return () => {
        const [count, setCount] = createSignal(0);
        const Badge = (p) => (<b>
      {"outer " + p.n}
      {p.children}
    </b>);
        return (<div>
      {$splice1(count, Badge)}
      <button onclick={() => setCount(count() + 1)}>more</button>
    </div>);
    };
});
}

// 48:19
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($capture0, $capture1) => (<$capture0 n={$capture1()}>
                <u>{"kid " + $capture1()}</u>
              </$capture0>));
}

// 65:5
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($ScriptBoundTagCarried => <$ScriptBoundTagCarried />)($splice0()));
}

// 71:33
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($ScriptBoundTagCarried => <$ScriptBoundTagCarried />)($splice0()));
}
