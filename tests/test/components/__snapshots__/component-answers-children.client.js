// 11:10
(module, exports, require) => {
exports.default = (() => <>counted</>);
}

// 15:10
(module, exports, require) => {
exports.default = (() => (<>
      <em>one</em>
      <em>two</em>
    </>));
}

// 27:5
(module, exports, require) => {
exports.default = (($splice0, $splice1) => (<div>
        {$splice0()}
        {$splice1()}
      </div>));
}
