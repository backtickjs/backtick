import { type Bundle, createRuntime } from "@backtickjs/core";
import * as Solid from "solid-js";
import type { JSX } from "solid-js";
import * as SolidWeb from "solid-js/web";
import "./styles.css";

const runtime = createRuntime({
  moduleMap: {
    "solid-js": Solid,
    "solid-js/web": SolidWeb,
  },
  installedPackages: {
    "solid-js": "1.9.17",
  },
});

const bundle = document.getElementById("bundle")!.textContent;
const page = await runtime.exec(bundle as Bundle<() => JSX.Element>);
SolidWeb.render(page, document.body);
