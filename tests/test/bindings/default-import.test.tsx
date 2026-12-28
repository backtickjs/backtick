import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { describe, it } from "node:test";
import { build } from "@backtickjs/bundler";
import { type Client, createRuntime, prelude } from "@backtickjs/core";
import { reactVersions } from "./reactVersions.tsx";

// A CommonJS package's default export is its `default` to a client, where Node
// reads all of `module.exports`: typed as the client gets it, however it's
// imported.
const cs = prelude`
  import Slider from "acme-ui/slider";
  import { default as Named } from "acme-ui/slider";
  import * as Package from "acme-ui/slider";
  import type Type from "acme-ui/slider";
`;

const modules = { "acme-ui/slider": "1.0.0" };

async function run<T>(input: Client<T>) {
  const { code } = await build({ input, modules });
  return createRuntime({
    // as an app's bundler gives it
    moduleMap: {
      "acme-ui/slider": createRequire(import.meta.url)("acme-ui/slider"),
    },
    installedPackages: { "acme-ui": "1.0.0" },
  }).exec(code);
}

describe("a default import in a prelude", () => {
  it("is the package's default export", async () => {
    assert.equal(await run(cs`new Slider(3).value + Slider.max`), 13);
    assert.equal(await run(cs`new Named(4).value`), 4);
    assert.equal(await run(cs`new Package.default(5).value`), 5);
  });

  it("is a type where it's a class, with its type arguments", async () => {
    const value = await run(cs`((slider: Slider<3>, same: Type<3>) => {
      const three: 3 = slider.value;
      const refs: { slider: Slider | null; props: Package.SliderProps } = {
        slider: same,
        props: { value: three },
      };
      return refs.props.value + Number(refs.slider === same);
    })(new Slider(3), new Slider(3))`);
    assert.equal(value, 4);
  });

  it("can be extended by a class", async () => {
    const value = await run(cs`(() => {
      class Doubled extends Slider {
        double = () => this.value * 2;
      }
      return new Doubled(2).double();
    })()`);
    assert.equal(value, 4);
  });
});

describe("a default import of a package without one", () => {
  it("is the package, however the app's module map has it", async () => {
    const { code } = await build({
      input: reactVersions,
      modules: { react: "19.2.3" },
    });
    const react = createRequire(import.meta.url)("react");
    for (const module of [
      react, // `require("react")`
      { ...react, default: react }, // `import * as React`, as Metro has it
    ]) {
      const runtime = createRuntime({
        moduleMap: { react: module },
        installedPackages: { react: "19.2.3" },
      });
      assert.deepEqual(runtime.exec(code), [react.version, react.version]);
    }
  });
});
