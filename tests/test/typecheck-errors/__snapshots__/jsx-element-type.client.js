// 3:12
(module, exports, require) => {
exports.default = (() => ({ For: require("solid-js").For, }));
}

// 17:20
(module, exports, require) => {
exports.default = (() => <div class="a"/>);
}

// 21:27
(module, exports, require) => {
exports.default = (() => <blink />);
}

// 28:26
(module, exports, require) => {
exports.default = (($splice0) => ($NotATag => <$NotATag />)($splice0()));
}

// 31:26
(module, exports, require) => {
exports.default = (() => (<>
    <span>a</span>
  </>));
}

// 37:21
(module, exports, require) => {
exports.default = (($prelude0) => {
    const { For } = $prelude0();
    return <For each={[]}>{(n) => <i>{n}</i>}</For>;
});
}

// 46:26
(module, exports, require) => {
exports.default = (() => <div nosuch={1}/>);
}

// 50:26
(module, exports, require) => {
exports.default = (() => <div class={1}/>);
}

// 55:22
(module, exports, require) => {
exports.default = (($splice0) => ($Fragment => <$Fragment />)($splice0()));
}

// 58:21
(module, exports, require) => {
exports.default = (() => <div>hello</div>);
}

// 59:23
(module, exports, require) => {
exports.default = (() => <div>{1}</div>);
}

// 60:23
(module, exports, require) => {
exports.default = (() => (<div>
    <span>a</span>
  </div>));
}
