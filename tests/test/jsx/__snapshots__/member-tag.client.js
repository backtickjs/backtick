// 11:10
(module, exports, require) => {
exports.default = (() => (props) => <b>{"badge " + props.n}</b>);
}

// 14:14
(module, exports, require) => {
exports.default = (($splice0, $splice1) => (<p>
    {($ui => <$ui.Badge n={1}/>)($splice0())}
    {($ui => <$ui.Badge n={2}></$ui.Badge>)($splice1())}
  </p>));
}
