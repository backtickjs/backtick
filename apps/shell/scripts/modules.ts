// Writes `build/modules.json`, the module map's modules at their versions, for
// `shell/modules`: data for servers that check apps against the phone, which
// can't import `shell/runtime` (deploying it would bundle the phone's packages).
import { writeFileSync } from "node:fs";
import { runtime } from "../build/client/runtime.js";

writeFileSync(
  new URL("../build/modules.json", import.meta.url),
  JSON.stringify(runtime.modules, null, 2) + "\n",
);
