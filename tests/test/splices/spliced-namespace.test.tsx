import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";

namespace sizes {
  export const small = 1;
}

it("splicedNamespace", async (t) => {
  await snapshotCase(t, "splicedNamespace", cs`$sizes.small + $sizes.small`);
});
