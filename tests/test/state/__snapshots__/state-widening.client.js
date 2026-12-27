// 5:15
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => require("solid-js"));
}

// 24:17
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1, $splice2, $splice3, $splice4) => () => {
    const [flag, setFlag] = $splice0().createSignal(true);
    const [tone, setTone] = $splice1().createSignal($splice2());
    const [step, setStep] = $splice3().createSignal(() => 0);
    return (<span onclick={() => {
            setFlag(false);
            setTone($splice4());
            setStep(() => () => 1);
        }}>
      {flag() + " " + tone() + " " + step()()}
    </span>);
});
}

// 42:36
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Widened => <$Widened />)($splice0()));
}
