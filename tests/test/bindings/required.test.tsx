import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { build } from "@backtickjs/bundler";
import { cs, createRuntime } from "@backtickjs/core";
import { render, screen } from "@solidjs/testing-library";
import { evaluate } from "../evaluate.ts";

const Acme = cs`require("acme-ui")`;
const React = cs`require("react")`;

const pick = cs`(dom: boolean) => {
  if (dom) {
    return require("react-dom").version;
  } else {
    return ${cs`require("react").version`};
  }
}`;

describe("a module a script requires", () => {
  it("is the app's", async () => {
    render(
      await evaluate(
        () =>
          cs`(
            <$Acme.Button variant="ghost" onClick={() => {}}>
              Save
            </$Acme.Button>
          )`,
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
    const shadowing = cs`() => {
      const require = (name: string) => ({ version: "the script's" });
      return [
        require("x").version,
        ${cs`require("y").version`},
        ${cs`$React.version`},
      ];
    }`;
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
