// 9:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ For: require("solid-js").For, }));
}

// 20:10
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => <circle cx="5" cy="5" r="4" fill="none" stroke="currentColor"/>);
}

// 23:22
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0, $splice1) => {
    const { For } = $prelude0();
    return () => {
        const Dot = (props) => (<circle cx={props.x} cy="5" r="2">
      <title>{"dot " + props.x}</title>
    </circle>);
        return (<div>
      <a href="/shapes">{"shapes"}</a>
      <svg viewBox="0 0 30 10" width="120">
        {$splice1()}
        <For each={[10, 20]}>{(x) => <Dot x={x}/>}</For>
        <foreignObject x="0" y="0" width="10" height="10">
          <p>{"html again"}</p>
        </foreignObject>
      </svg>
    </div>);
    };
});
}

// 45:41
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($SvgNamespace => <$SvgNamespace />)($splice0()));
}

// 50:55
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($SvgNamespace => <$SvgNamespace />)($splice0()));
}
