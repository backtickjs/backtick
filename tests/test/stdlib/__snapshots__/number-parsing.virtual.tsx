import { it } from "node:test";
import { cs } from "@backtickjs/core";
import { snapshotCase } from "../snapshotCase.ts";

// A namespace static, reached the way `Math.floor` and `Array.from` are: the
// whole of `Number.parseInt` is one name the client answers, so `Number` is a
// front rather than a value and nothing is read off it.
const Parsed = cs.lift(0 || (() => () => {
  const __cs_whole = Number.parseInt("42px");
  const __cs_based = Number.parseInt("ff", 16);
  const __cs_fractional = Number.parseFloat("1.5");
  return <span>{__cs_whole + __cs_based + __cs_fractional + ""}</span>;
})());

it("Parsed", async (t) => {
  await snapshotCase(t, "Parsed", cs.lift(0 || (() => (($Parsed) => <$Parsed />)(cs.splice((Parsed))))()));
});
