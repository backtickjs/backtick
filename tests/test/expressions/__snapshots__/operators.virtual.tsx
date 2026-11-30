import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";

// Every JavaScript operator, answering what JavaScript answers.
const binaryOperators = cs.lift(0 || (() => () => {
  const __cs_n = 5;
  return [
    __cs_n ** 2,
    __cs_n & 6,
    __cs_n | 8,
    __cs_n ^ 1,
    __cs_n << 2,
    -__cs_n >> 1,
    -__cs_n >>> 28,
    __cs_n == 5,
    __cs_n != 5,
    "length" in [__cs_n],
    [__cs_n] instanceof Array,
  ];
})());

it("binaryOperators", async (t) => {
  await snapshotCase(t, "binaryOperators", cs.lift(0 || (() => (cs.splice((binaryOperators)))())()));
});

const unaryOperators = cs.lift(0 || (() => () => {
  const __cs_s = "7";
  const __cs_o: { a?: number; b: number } = { a: 1, b: 2 };
  const __cs_deleted = delete __cs_o.a;
  return [+__cs_s, ~5, void __cs_s === null, __cs_deleted, "a" in __cs_o];
})());

it("unaryOperators", async (t) => {
  await snapshotCase(t, "unaryOperators", cs.lift(0 || (() => (cs.splice((unaryOperators)))())()));
});

const assignmentOperators = cs.lift(0 || (() => () => {
  let __cs_n = 3;
  __cs_n **= 2;
  __cs_n <<= 1;
  __cs_n >>= 2;
  __cs_n >>>= 1;
  __cs_n &= 7;
  __cs_n |= 8;
  __cs_n ^= 1;
  let __cs_a: number | null = null;
  __cs_a ??= 4;
  let __cs_b = false;
  __cs_b ||= true;
  let __cs_c = true;
  __cs_c &&= false;
  return [__cs_n, __cs_a, __cs_b, __cs_c];
})());

it("assignmentOperators", async (t) => {
  await snapshotCase(t, "assignmentOperators", cs.lift(0 || (() => (cs.splice((assignmentOperators)))())()));
});

// Anything a reference can name is a target: a variable, a member, an element.
const assignmentTargets = cs.lift(0 || (() => () => {
  const __cs_o = { n: 1 };
  const __cs_list = [1, 2];
  __cs_o.n += 1;
  __cs_o.n++;
  __cs_list[0] = 10;
  __cs_list[1] **= 3;
  --__cs_list[1];
  return [__cs_o.n, __cs_list];
})());

it("assignmentTargets", async (t) => {
  await snapshotCase(t, "assignmentTargets", cs.lift(0 || (() => (cs.splice((assignmentTargets)))())()));
});

// `,` evaluates both sides and answers the right one.
const commaOperator = cs.lift(0 || (() => () => {
  let __cs_n = 0;
  const __cs_last = (__cs_n++, __cs_n + 10);
  return [__cs_n, __cs_last];
})());

it("commaOperator", async (t) => {
  await snapshotCase(t, "commaOperator", cs.lift(0 || (() => (cs.splice((commaOperator)))())()));
});
