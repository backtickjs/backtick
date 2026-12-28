// 5:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ Slider: require("acme-ui/slider").default ?? require("acme-ui/slider"), Package: require("acme-ui/slider"), }));
}

// 12:23
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { Slider } = $prelude0();
    return new Slider.default(1);
});
}

// 15:22
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { Package } = $prelude0();
    return Package.default.default;
});
}

// 18:30
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { Slider } = $prelude0();
    return new Slider("1");
});
}

// 21:26
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => (slider) => slider.value);
}

// 24:28
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { Type } = $prelude0();
    return new Type(1);
});
}
