// 8:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ createSignal: require("solid-js").createSignal, }));
}

// 16:23
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal } = $prelude0();
    return () => {
        const [count, setCount] = createSignal(0);
        return (<button onclick={() => setCount(count() + 1)}>{"child " + count()}</button>);
    };
});
}

// 24:10
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1) => (<section>
      <h2>{$splice0()}</h2>
      {($CounterButton => <$CounterButton />)($splice1())}
    </section>));
}

// 32:16
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0, $splice1) => {
    const { createSignal } = $prelude0();
    return () => {
        const [count, setCount] = createSignal(0);
        return (<div>
      <button onclick={() => setCount(count() + 1)}>
        {"parent " + count()}
      </button>
      {$splice1(count)}
    </div>);
    };
});
}

// 39:27
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($capture0) => "Section " + $capture0());
}

// 45:31
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Parent => <$Parent />)($splice0()));
}
