import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";

// Invocations nest, and each one is an instance. `Outer` renders `Inner`, which
// renders the `Text`, so there are three entries — and `Outer`'s content is a
// reference to `Inner`'s rather than an element of its own.
//
// A flag on the resolved element couldn't express this: the outer mark would
// overwrite the inner one and both invocations would collapse into a single
// entry, sharing one instance and therefore one lifetime for any state they
// declared.
async function Inner() {
  return cs.lift(0 || (() => <span>x</span>)());
}

async function Outer() {
  return <Inner />;
}

it("componentNesting", async (t) => {
  await snapshotCase(t, "componentNesting", cs.lift(0 || (() => <div>{(cs.splice((<Outer />)))}</div>)()));
});
