// 5:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ createSignal: require("solid-js").createSignal, }));
}

// 15:23
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal } = $prelude0();
    return () => {
        const [said, setSaid] = createSignal("");
        return (<form onsubmit={(event) => {
                event.preventDefault();
                setSaid(event.type + " " + event.cancelable);
            }}>
      <textarea oninput={(event) => setSaid(event.currentTarget.value)}/>
      <input oninput={(event) => setSaid(event.currentTarget.value)}/>
      <button onclick={(event) => setSaid(event.clientX + " " + event.currentTarget.tagName)}>
        {said()}
      </button>
    </form>);
    };
});
}

// 39:42
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => $splice0()());
}
