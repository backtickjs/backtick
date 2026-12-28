// 8:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ createSignal: require("solid-js").createSignal, onMount: require("solid-js").onMount, }));
}

// 17:9
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal } = $prelude0();
    return () => {
        const [field, setField] = createSignal(null);
        return (<div>
              <input aria-label="name" ref={(element) => setField(element)}/>
              <button onclick={() => field()?.focus()}>edit</button>
            </div>);
    };
});
}

// 35:9
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { onMount } = $prelude0();
    return () => {
        return (<input aria-label="name" ref={(element) => onMount(() => element.focus())}/>);
    };
});
}

// 50:22
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => () => <input aria-label="name" ref={() => { }}/>);
}

// 74:11
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal } = $prelude0();
    return () => {
        const [shown, setShown] = createSignal(true);
        const [n, setN] = createSignal(0);
        return (<div>
                <button onclick={() => setN(n() + 1)}>{"n " + n()}</button>
                {shown() ? (<p ref={() => window.console.log(n())}>shown</p>) : null}
              </div>);
    };
});
}
