// 7:14
(module, exports, require) => {
exports.default = (() => class Base {
    value;
    constructor(value) {
        this.value = value;
    }
    greet() {
        return "hi " + String(this.value);
    }
});
}

// 14:22
(module, exports, require) => {
exports.default = (($splice0) => () => {
    class Loud extends $splice0() {
        greet() {
            return super.greet() + "!";
        }
    }
    return new Loud("Ada").greet();
});
}

// 23:25
(module, exports, require) => {
exports.default = (($splice0) => () => {
    class Counted extends $splice0() {
        greet() {
            return super.greet() + " times";
        }
    }
    return new Counted(3).greet();
});
}

// 34:37
(module, exports, require) => {
exports.default = (($splice0) => $splice0()());
}

// 39:37
(module, exports, require) => {
exports.default = (($splice0) => $splice0()());
}
