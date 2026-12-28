// 5:12
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => ({ For: require("solid-js").For, }));
}

// 40:5
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($prelude0, $splice1) => {
    const { For } = $prelude0();
    return (<div>
        <For each={$splice1()}>
          {(order) => (<div>
              <img src={"https://img.example.com/" + order.id + ".png"} alt=""/>
              <span>{order.customer.name}</span>
              <span>{order.customer.city}</span>
              <For each={order.items}>
                {(item) => <span>{item.sku + " x" + item.qty}</span>}
              </For>
              <span>{"$" + order.total}</span>
            </div>)}
        </For>
      </div>);
});
}
