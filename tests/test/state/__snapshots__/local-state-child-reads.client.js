// 10:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ createSignal: require("solid-js").createSignal, }));
}

// 29:7
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1, $splice2, $splice3, $splice4, $splice5) => (<div>
    <span style={"font-size: " + ($splice0()[0]() === $splice1() ? 20 : 16) + "px"}>
      {"row " + $splice2() + " of " + $splice3()[0]()}
    </span>
    {$splice4()[0]() === $splice5() ? <span>marker</span> : null}
  </div>));
}

// 38:22
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0, $splice1, $splice2) => {
    const { createSignal } = $prelude0();
    return () => {
        const selected = createSignal(0);
        return (<div>
      <span onclick={() => selected[1](1)}>select</span>
      {$splice1(selected)}
      {$splice2(selected)}
    </div>);
    };
});
}

// 43:27
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => 0);
}

// 43:44
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($capture0) => $capture0);
}

// 44:27
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => 1);
}

// 44:44
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($capture0) => $capture0);
}

// 67:30
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($ReadingPanel => <$ReadingPanel />)($splice0()));
}

// 86:41
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($ReadingPanel => <$ReadingPanel />)($splice0()));
}
