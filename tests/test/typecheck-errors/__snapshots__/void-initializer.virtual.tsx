import { cs } from "@backtickjs/core";

// A call of a function that returns nothing produces no value: its `void`
// result can't initialize a variable.
const ping = cs.lift(0 || (() => () => {
  let __cs_n = 0;
  __cs_n = 1;
})());

const script = cs.lift(0 || (() => () => {
  const __cs_x = (cs.splice((ping)))();
  return 1;
})());

// An error inside a checked initializer reports once: the duplicate copy
// the check sequences is shielded.
const label = cs.lift(0 || (() => (__cs_text: string) => {
  return __cs_text;
})());

const wrongArgument = cs.lift(0 || (() => () => {
  // @ts-expect-error: Argument of type 'boolean' is not assignable to parameter of type 'string'.
  const __cs_x = (cs.splice((label)))(true);
  return 1;
})());
