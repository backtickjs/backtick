// 9:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ createSignal: require("solid-js").createSignal, }));
}

// 36:30
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => (<a href="/counter" id="press">
        go
      </a>));
}

// 50:30
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => (<div>
        <svg>
          <path />
        </svg>
      </div>));
}

// 69:29
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => <svg viewBox="0 0 279 38"/>);
}

// 77:29
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => (<svg>
        <path stroke-width={2} fill-rule="evenodd"/>
        <filter color-interpolation-filters="sRGB"/>
      </svg>));
}

// 94:29
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => (<svg>
        <linearGradient gradientTransform="rotate(90)"/>
        <feTurbulence numOctaves={3}/>
      </svg>));
}

// 107:29
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => <div tabIndex={2}/>);
}

// 115:17
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal } = $prelude0();
    return () => {
        const [text, setText] = createSignal("first");
        const [isOn, setIsOn] = createSignal(false);
        return (<div>
        <input aria-label="text" value={text()}/>
        <input type="checkbox" aria-label="on" checked={isOn()}/>
        <button onclick={() => {
                setText("second");
                setIsOn(true);
            }}>
          write
        </button>
      </div>);
    };
});
}

// 135:33
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Field => <$Field />)($splice0()));
}
