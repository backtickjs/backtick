// 6:25
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => () => {
    const n = 5;
    return [
        n ** 2,
        n & 6,
        n | 8,
        n ^ 1,
        n << 2,
        -n >> 1,
        -n >>> 28,
        n == 5,
        n != 5,
        "length" in [n],
        [n] instanceof Array,
    ];
});
}

// 24:44
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => $splice0()());
}

// 27:24
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => () => {
    const s = "7";
    const o = { a: 1, b: 2 };
    const deleted = delete o.a;
    return [+s, ~5, void s === null, deleted, "a" in o];
});
}

// 35:43
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => $splice0()());
}

// 38:29
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => () => {
    let n = 3;
    n **= 2;
    n <<= 1;
    n >>= 2;
    n >>>= 1;
    n &= 7;
    n |= 8;
    n ^= 1;
    let a = null;
    a ??= 4;
    let b = false;
    b ||= true;
    let c = true;
    c &&= false;
    return [n, a, b, c];
});
}

// 57:48
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => $splice0()());
}

// 61:27
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => () => {
    const o = { n: 1 };
    const list = [1, 2];
    o.n += 1;
    o.n++;
    list[0] = 10;
    list[1] **= 3;
    --list[1];
    return [o.n, list];
});
}

// 73:46
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => $splice0()());
}

// 77:23
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => () => {
    let n = 0;
    const last = (n++, n + 10);
    return [n, last];
});
}

// 84:42
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => $splice0()());
}
