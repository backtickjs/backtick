// 8:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ ErrorBoundary: require("solid-js").ErrorBoundary, Index: require("solid-js").Index, Match: require("solid-js").Match, Suspense: require("solid-js").Suspense, Switch: require("solid-js").Switch, Portal: require("solid-js/web").Portal, }));
}

// 17:17
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0, $splice1) => {
    const { Index } = $prelude0();
    return (<ul>
    <Index each={$splice1()}>
      {(row, index) => <li>{index + ": " + row()}</li>}
    </Index>
  </ul>);
});
}

// 25:18
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { Switch, Match } = $prelude0();
    return (<Switch fallback={<p>none</p>}>
    <Match when={1 > 2}>
      <p>wrong</p>
    </Match>
    <Match when={2 > 1}>
      <p>right</p>
    </Match>
  </Switch>);
});
}

// 39:17
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => () => {
    throw "drawn wrong";
});
}

// 42:16
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0, $splice1) => {
    const { ErrorBoundary } = $prelude0();
    return () => (<ErrorBoundary fallback={<p>caught</p>}>
    {($Thrower => <$Thrower />)($splice1())}
  </ErrorBoundary>);
});
}

// 48:19
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { Suspense } = $prelude0();
    return () => (<Suspense fallback={<p>loading</p>}>
    <p>loaded</p>
  </Suspense>);
});
}

// 54:18
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { Portal } = $prelude0();
    return () => (<div>
    <p>here</p>
    <Portal>
      <p>elsewhere</p>
    </Portal>
  </div>);
});
}
