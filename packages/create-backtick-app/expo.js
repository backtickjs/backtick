import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { version } = require("./package.json");

export const description = "React Native, with Expo";

export function create(args) {
  const { status } = spawnSync(
    process.execPath,
    [
      require.resolve("create-expo-app"),
      ...args,
      "--template",
      `@backtickjs/template-expo@${version}`,
    ],
    { stdio: "inherit" },
  );
  process.exit(status ?? 1);
}
