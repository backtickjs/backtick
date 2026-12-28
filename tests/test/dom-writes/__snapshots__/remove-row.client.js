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
        return (<table>
      <tbody>
        <For each={ids()}>
          {(id) => (<tr id={"row-" + id}>
              <td>
                <button onclick={() => setIds(ids().filter((each) => each !== id))}>
                  {"remove " + id}
                </button>
              </td>
            </tr>)}
        </For>
      </tbody>
    </table>);
    };
});
}

// 40:53
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($RemovableRows => <$RemovableRows />)($splice0()));
}
