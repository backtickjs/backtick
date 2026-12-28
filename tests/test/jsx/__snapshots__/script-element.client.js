// 5:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ createSignal: require("solid-js").createSignal, }));
}

// 13:14
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal } = $prelude0();
    return () => {
        const [label, setLabel] = createSignal("hi");
        const row = (size) => {
            const css = "font-size: " + size + "px";
            const press = () => setLabel("held");
            return (<div style={css}>
        <span style={css} onclick={() => setLabel("pressed")}>
          {label()}
        </span>
        <span style="font-size: 8px">fixed</span>
        <span style={css} onclick={press}>
          held
        </span>
      </div>);
        };
        return <div style="padding: 0">{row(12)}</div>;
    };
});
}

// 38:33
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Card => <$Card />)($splice0()));
}
