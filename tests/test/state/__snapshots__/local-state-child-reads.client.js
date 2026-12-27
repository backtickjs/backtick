// 10:15
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => require("solid-js"));
}

// 27:7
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

// 36:22
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1, $splice2) => () => {
    const selected = $splice0().createSignal(0);
    return (<div>
      <span onclick={() => selected[1](1)}>select</span>
      {$splice1(selected)}
      {$splice2(selected)}
    </div>);
});
}

// 41:27
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => 0);
}

// 41:44
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($capture0) => $capture0);
}

// 42:27
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => 1);
}

// 42:44
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($capture0) => $capture0);
}

// 65:30
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($ReadingPanel => <$ReadingPanel />)($splice0()));
}

// 84:41
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($ReadingPanel => <$ReadingPanel />)($splice0()));
}
