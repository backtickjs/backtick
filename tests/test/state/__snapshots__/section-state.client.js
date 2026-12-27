// 8:15
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => require("solid-js"));
}

// 14:23
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => () => {
    const [count, setCount] = $splice0().createSignal(0);
    return (<button onclick={() => setCount(count() + 1)}>{"child " + count()}</button>);
});
}

// 22:10
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1) => (<section>
      <h2>{$splice0()}</h2>
      {($CounterButton => <$CounterButton />)($splice1())}
    </section>));
}

// 30:16
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1) => () => {
    const [count, setCount] = $splice0().createSignal(0);
    return (<div>
      <button onclick={() => setCount(count() + 1)}>
        {"parent " + count()}
      </button>
      {$splice1(count)}
    </div>);
});
}

// 37:27
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($capture0) => "Section " + $capture0());
}

// 43:31
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Parent => <$Parent />)($splice0()));
}
