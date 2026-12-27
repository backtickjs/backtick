// 8:15
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => require("solid-js"));
}

// 9:18
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => require("solid-js/web"));
}

// 15:17
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1) => (<ul>
    {($Solid => <$Solid.Index each={$splice1()}>
      {(row, index) => <li>{index + ": " + row()}</li>}
    </$Solid.Index>)($splice0())}
  </ul>));
}

// 23:18
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1, $splice2) => (($Solid => <$Solid.Switch fallback={<p>none</p>}>
    {($Solid => <$Solid.Match when={1 > 2}>
      <p>wrong</p>
    </$Solid.Match>)($splice1())}
    {($Solid => <$Solid.Match when={2 > 1}>
      <p>right</p>
    </$Solid.Match>)($splice2())}
  </$Solid.Switch>)($splice0())));
}

// 37:17
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => () => {
    throw "drawn wrong";
});
}

// 40:16
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1) => () => (($Solid => <$Solid.ErrorBoundary fallback={<p>caught</p>}>
    {($Thrower => <$Thrower />)($splice1())}
  </$Solid.ErrorBoundary>)($splice0())));
}

// 46:19
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => () => (($Solid => <$Solid.Suspense fallback={<p>loading</p>}>
    <p>loaded</p>
  </$Solid.Suspense>)($splice0())));
}

// 52:18
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => () => (<div>
    <p>here</p>
    {($SolidWeb => <$SolidWeb.Portal>
      <p>elsewhere</p>
    </$SolidWeb.Portal>)($splice0())}
  </div>));
}
