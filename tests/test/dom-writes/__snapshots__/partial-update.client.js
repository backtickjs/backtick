// 10:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ For: require("solid-js").For, createSignal: require("solid-js").createSignal, }));
}

// 17:16
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0) => {
    const { createSignal, For } = $prelude0();
    return () => {
        const rows = [1, 2, 3, 4].map((id) => ({
            id: id,
            label: createSignal("row " + id),
        }));
        const update = () => {
            for (let index = 0; index < rows.length; index = index + 2) {
                const label = rows[index].label;
                label[1](label[0]() + " !!!");
            }
        };
        return (<div>
      <button onclick={update}>update</button>
      <table>
        <tbody>
          <For each={rows}>
            {(row) => (<tr id={"row-" + row.id}>
                <td>{row.label[0]()}</td>
              </tr>)}
          </For>
        </tbody>
      </table>
    </div>);
    };
});
}

// 47:53
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($Labels => <$Labels />)($splice0()));
}
