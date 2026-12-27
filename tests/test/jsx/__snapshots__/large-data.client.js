// 5:15
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (() => require("solid-js"));
}

// 38:5
(module, exports, require) => {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (($splice0, $splice1, $splice2) => (<div>
        {($Solid => <$Solid.For each={$splice1()}>
          {(order) => (<div>
              <img src={"https://img.example.com/" + order.id + ".png"} alt=""/>
              <span>{order.customer.name}</span>
              <span>{order.customer.city}</span>
              {($Solid => <$Solid.For each={order.items}>
                {(item) => <span>{item.sku + " x" + item.qty}</span>}
              </$Solid.For>)($splice2())}
              <span>{"$" + order.total}</span>
            </div>)}
        </$Solid.For>)($splice0())}
      </div>));
}
