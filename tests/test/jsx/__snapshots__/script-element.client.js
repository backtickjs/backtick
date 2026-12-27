// 5:15
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => require("solid-js"));
}

// 11:14
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => () => {
    const [label, setLabel] = $splice0().createSignal("hi");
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
});
}

// 36:33
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Card => <$Card />)($splice0()));
}
