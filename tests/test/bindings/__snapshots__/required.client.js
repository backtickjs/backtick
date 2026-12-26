// 8:14
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => require("acme-ui"));
}

// 9:15
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => require("react"));
}

// 11:14
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => (dom) => {
    if (dom) {
        return require("react-dom").version;
    }
    else {
        return $splice0();
    }
});
}

// 15:14
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => require("react").version);
}

// 24:11
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => (($Acme => <$Acme.Button variant="ghost" onClick={() => { }}>
              Save
            </$Acme.Button>)($splice0())));
}

// 49:23
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1) => () => {
    const require = (name) => ({ version: "the script's" });
    return [
        require("x").version,
        $splice0(require),
        $splice1(require),
    ];
});
}

// 53:11
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($capture0) => $capture0("y").version);
}

// 54:11
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => $splice0().version);
}
