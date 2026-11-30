// 19:20
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1, $splice2) => () => {
    const build = (from) => {
        return Array.from({ length: 3 }, (_, at) => {
            return { id: from + at, label: $splice0()("row " + (from + at)) };
        });
    };
    const [held, setHeld] = $splice1()(build(1));
    return (<div>
      <ul class="rows">
        {($For => <$For each={held()}>
          {(row) => (<li onclick={() => row.label[1]("pressed")}>{row.label[0]()}</li>)}
        </$For>)($splice2())}
      </ul>
    </div>);
});
}

// 42:39
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($MemberRows => <$MemberRows />)($splice0()));
}
