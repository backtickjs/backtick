// 9:15
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => require("solid-js"));
}

// 14:23
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1) => () => {
    const [ids, setIds] = $splice0().createSignal([1, 2, 3, 4, 5]);
    return (<table>
      <tbody>
        {($Solid => <$Solid.For each={ids()}>
          {(id) => (<tr id={"row-" + id}>
              <td>
                <button onclick={() => setIds(ids().filter((each) => each !== id))}>
                  {"remove " + id}
                </button>
              </td>
            </tr>)}
        </$Solid.For>)($splice1())}
      </tbody>
    </table>);
});
}

// 38:53
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0) => ($RemovableRows => <$RemovableRows />)($splice0()));
}
