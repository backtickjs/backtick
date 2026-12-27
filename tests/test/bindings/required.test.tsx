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
      moduleMap: {
        react: { version: "react's" },
        "react-dom": { version: "react-dom's" },
      },
      installedPackages: { react: "1.0.0", "react-dom": "1.0.0" },
    });
    const { code } = await build({ input: pick, modules: runtime.modules });
    const run = runtime.exec(code);
    assert.equal(run(false), "react's");
    assert.equal(run(true), "react-dom's");
  });

  it("is refused where the app doesn't provide it, in a branch or not", async () => {
    await assert.rejects(
      build({ input: pick, modules: { react: "1.0.0" } }),
      /^UnsupportedModuleError: The bundle requires "react-dom", which isn't in the app's moduleMap/,
    );
  });

  it("is refused where Solid's compiler added it", async () => {
    await assert.rejects(
      build({ input: cs`<p>Hello</p>`, modules: { "solid-js": "1.9.14" } }),
      /^UnsupportedModuleError: The bundle requires "solid-js\/web", which isn't in the app's moduleMap/,
    );
  });

  it("is refused by the server's rule, asked once per module", async () => {
    const asked: unknown[] = [];
    const twice = cs`[$pick, () => require("react")]`;
    const refusing = (reason?: string) =>
      build({
        input: twice,
        modules: { react: "19.2.3", "react-dom": "19.2.3" },
        refuseModule: (module) => {
          asked.push(module);
          return reason;
        },
      });
    await refusing();
    assert.equal(asked.length, 2);
    assert.deepEqual(asked[0], {
      specifier: "react",
      version: "19.2.3",
    });
    await assert.rejects(
      refusing("a known flaw"),
      /^UnsupportedModuleError: The bundle requires "react@19.2.3", refused: a known flaw$/,
    );
  });
});
