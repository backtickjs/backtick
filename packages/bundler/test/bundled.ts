import type { Client } from "@backtickjs/core";
import { build } from "../dist/bundler.js";

// What a server sends, bundled: built with no plugins, so its JSX
// stays JSX, against the package the tests import from.
export async function bundled(input: Client<unknown>): Promise<string> {
  const { code } = await build({
    input,
    modules: { "solid-js": "1.9.14" },
  });
  return code;
}
