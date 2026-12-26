import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { build } from "@backtickjs/bundler";
import { cs, createRuntime } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { evaluate } from "../evaluate.ts";

const Acme = cs.lift(0 || (() => cs.require<typeof import("acme-ui")>("acme-ui"))());
const React = cs.lift(0 || (() => cs.require<typeof import("react")>("react"))());

const pick = cs.lift(0 || (() => (__cs_dom: boolean) => {
  if (__cs_dom) {
    return cs.require<typeof import("react-dom")>("react-dom").version;
  } else {
    return (cs.splice(cs.lift(0 || (() => cs.require<typeof import("react")>("react").version)())));
  }
})());

describe("a module a script requires", () => {
  it("is the app's", async () => {
    render(
      await evaluate(
        () =>
          cs.lift(0 || (() => (
            (void (Acme), (($Acme) => <$Acme.Button variant="ghost" onClick={() => {}}>
              Save
            </$Acme.Button>)(cs.splice((Acme))))
          ))()),
      ),
    );
    assert.equal(screen.getByRole("button").className, "ghost");
  });

  it("is required where the script reaches it", async () => {
    const runtime = createRuntime({
      moduleMap: { react: { version: "here" } },
      installedPackages: { react: "1.0.0" },
    });
    const { code } = await build({ input: pick, modules: runtime.modules });
    const run = runtime.exec(code);
    assert.equal(run(false), "here");
    assert.throws(
      () => run(true),
      /requires "react-dom", which isn't in the moduleMap/,
    );
  });

  it("is a script's own `require` where it declares one", async () => {
    const shadowing = cs.lift(0 || (() => () => {
      const __cs_require = (__cs_name: string) => ({ version: "the script's" });
      return [
        __cs_require("x").version,
        (cs.splice(cs.lift(0 || (() => __cs_require("y").version)()))),
        (cs.splice(cs.lift(0 || (() => (cs.splice((React))).version)()))),
      ];
    })());
    const runtime = createRuntime({
      moduleMap: { react: { version: "the app's" } },
      installedPackages: { react: "1.0.0" },
    });
    const { code } = await build({
      input: shadowing,
      modules: runtime.modules,
    });
    assert.deepEqual(runtime.exec(code)(), [
      "the script's",
      "the script's",
      "the app's",
    ]);
  });
});
