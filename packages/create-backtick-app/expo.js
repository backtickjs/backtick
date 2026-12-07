import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);

export const description = "React Native, with Expo";

export function create(args, packageManager) {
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
  if (status === 0) {
    console.log(`
Every screen comes from your server. Start it in another terminal, in your app's folder:

  ${packageManager} run server
`);
  }
  process.exit(status ?? 1);
}
