import { it } from "node:test";
import { prelude } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";

const cs = prelude`
  import { createSignal } from "solid-js";
`;

// What a splice hands over keeps the width the host gave it.
//
// `const five = 5` has the literal type `5`, and an enum member has its own, so
// a signal built from either would take no other value if the splice retyped what
// it crossed. It does not: `cs.splice` reads its argument unbound, leaving the
// binding to decide the width — `number` for the one, `Color` for the other.
//
// The writes are the assertion, each an error the moment a bound comes back to
// `cs.splice`. An action, so a write is what the script is for: in one that
// returns a value they would be side effects as well, and that error would
// stand beside the one under test.
enum Color {
  Red = 0,
  Blue = 1,
}

const five = 5;

const splicedLiteralWidens = cs.lift(0 || (() => () => {
  const [__cs_n, __cs_setN] = __cs_createSignal((cs.splice((five))));
  __cs_setN(6);
  const [__cs_c, __cs_setC] = __cs_createSignal((cs.splice(Color.Red)));
  __cs_setC((cs.splice(Color.Blue)));
  return [__cs_n(), __cs_c()];
})());

it("splicedLiteralWidens", async (t) => {
  await snapshotCase(t, "splicedLiteralWidens", cs.lift(0 || (() => (cs.splice((splicedLiteralWidens)))())()));
});


  import { createSignal as __cs_createSignal } from "solid-js";
