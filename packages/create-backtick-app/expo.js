import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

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
    // Without a name, create-expo asks for one, so the folder is unknown here.
    const [name] = parseArgs({
      args,
      allowPositionals: true,
      strict: false,
    }).positionals;
    const cd = name?.includes(" ") ? `"${name}"` : name;
    console.log(`
Start your server first, in another terminal:

${cd ? `  cd ${cd}\n` : ""}  ${packageManager} run server
`);
  }
  process.exit(status ?? 1);
}
