import assert from "node:assert/strict";
import { it } from "node:test";
import { build } from "@backtickjs/bundler";
import { cs } from "@backtickjs/core";

// A server component written as a tag in a script, past the typechecker:
// refused when bundling, pointing at the splice it belongs in.
function Rule() {
  return cs.lift(0 || (() => <hr />)());
}

it("refuses a server component as a tag in a script", async () => {
  await assert.rejects(
    build({
      input: cs.lift(0 || (() => (
        <div>
          {/* @ts-expect-error: not assignable to parameter of type 'Spliceable'. */}
          {(($Rule) => <$Rule />)(cs.splice((Rule)))}
        </div>
      ))()),
      modules: { "solid-js/web": "1.9.14" },
    }),
    {
      message:
        "Can't splice the host function `Rule`: it only runs on the host. Write a client function, cs`(n: number) => …`, or draw a server component as a tag, `{${<Rule />}}`.",
    },
  );
});
