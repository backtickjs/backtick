// 10:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ Slider: require("acme-ui/slider").default, Named: require("acme-ui/slider").default, Package: require("acme-ui/slider"), }));
}

// 32:28
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { Slider } = $prelude0();
    return new Slider(3).value + Slider.max;
});
}

// 33:28
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { Named } = $prelude0();
    return new Named(4).value;
});
}

// 34:28
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { Package } = $prelude0();
    return new Package.default(5).value;
});
}

// 38:29
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { Slider } = $prelude0();
    return ((slider, same) => {
        const three = slider.value;
        const refs = {
            slider: same,
            props: { value: three },
        };
        return refs.props.value + Number(refs.slider === same);
    })(new Slider(3), new Slider(3));
});
}

// 50:29
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { Slider } = $prelude0();
    return (() => {
        class Doubled extends Slider {
            double = () => this.value * 2;
        }
        return new Doubled(2).double();
    })();
});
}
