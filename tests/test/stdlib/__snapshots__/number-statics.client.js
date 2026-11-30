// 8:17
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => () => {
    const positive = Number.EPSILON > 0;
    const largest = Number.MAX_VALUE > 1e308;
    const safe = Number.MAX_SAFE_INTEGER === 9007199254740991 &&
        Number.MIN_SAFE_INTEGER === -9007199254740991 &&
        Number.MIN_VALUE > 0 &&
        Number.isSafeInteger(3) &&
        !Number.isSafeInteger(Number.MAX_SAFE_INTEGER + 1);
    const whole = Number.isInteger(2);
    const fractional = Number.isInteger(2.5);
    const written = Number.isFinite("2");
    return (<span>
      {whole +
            " " +
            fractional +
            " " +
            written +
            " " +
            positive +
            " " +
            largest +
            " " +
            safe}
    </span>);
});
}

// 39:36
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Checked => <$Checked />)($splice0()));
}
