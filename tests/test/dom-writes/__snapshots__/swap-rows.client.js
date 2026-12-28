// 9:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ For: require("solid-js").For, createSignal: require("solid-js").createSignal, }));
}

// 16:23
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal, For } = $prelude0();
    return () => {
        const [ids, setIds] = createSignal([1, 2, 3, 4, 5]);
        const swap = () => {
            const held = ids();
            setIds(held.with(1, held[3]).with(3, held[1]));
        };
        return (<div>
      <button onclick={swap}>swap</button>
      <table>
        <tbody>
          <For each={ids()}>
            {(id) => (<tr id={"row-" + id}>
                <td>{"row " + id}</td>
              </tr>)}
          </For>
        </tbody>
      </table>
    </div>);
    };
});
}

// 41:53
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($SwappableRows => <$SwappableRows />)($splice0()));
}
