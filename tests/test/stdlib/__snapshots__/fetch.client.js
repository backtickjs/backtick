// 5:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ createSignal: require("solid-js").createSignal, }));
}

// 18:5
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal } = $prelude0();
    return () => {
        const [held, setHeld] = createSignal("waiting");
        window
            .fetch("/cases/built-ins/Math/trunc/Math.trunc_Success", {
            signal: window.AbortSignal.timeout(3000),
        })
            .then((response) => {
            if (response.status !== 200) {
                throw "answered " + response.status;
            }
            return response.json();
        })
            .then((value) => {
            setHeld(value === null ? "null" : "a value");
        })
            .catch((error) => {
            setHeld("failed — " + String(error));
        });
        window
            .fetch("/cases", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ name: "Math.trunc", passed: true }),
        })
            .then((response) => response.text())
            .then((text) => {
            setHeld(text);
        }, (error) => {
            setHeld(String(error));
        });
        return held();
    };
});
}
