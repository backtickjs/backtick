import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);

export const description = "React Native, with Expo";

export function create(args) {
  const { status } = spawnSync(
    process.execPath,
    [
      require.resolve("create-expo"),
      ...args,
      "--template",
      fileURLToPath(new URL("templates/expo", import.meta.url)),
    ],
    { stdio: "inherit" },
  );
  process.exit(status ?? 1);
}
