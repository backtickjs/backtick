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

// 57:22
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => <p>Hello</p>);
}

// 64:19
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => [$splice0(), () => require("react")]);
}
