import { cs } from "@backtickjs/core";
declare const { createSignal }: import("@backtickjs/core").ClientModule<typeof import("solid-js")>;

// A host object with behaviour reaching a cell, refused where it is written.
//
// A cell is the one place a splice lands with nothing waiting for it: every
// other position has a bound — the binding, the receiver a member is read off,
// the operator it stands beside — and `$createSignal` takes its initial
// unbound, so that the width the host gave the value survives. The binding it
// lands in would take it, and the bundle would be the first to say no.
//
// What says no here is the splice itself: what it answers with is checked
// against `Spliceable`, which a `Date` is not.
const host = new Date();

export default cs.lift(0 || (() => () => {
  // @ts-expect-error: Argument of type 'Date' is not assignable to parameter of type 'Spliceable'.
  const [__cs_held, __cs_setHeld] = (cs.splice((createSignal)))((cs.splice((host))));
  // @ts-expect-error: Argument of type 'Date' is not assignable to parameter of type 'Spliceable'.
  __cs_setHeld((cs.splice((host))));
})());
