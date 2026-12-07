import {
  cpSync,
  existsSync,
  readdirSync,
  readFileSync,
  renameSync,
  writeFileSync,
} from "node:fs";
import { basename, join, relative, resolve } from "node:path";
import { parseArgs } from "node:util";

export const description = "Solid, on the web";

export function create(args, packageManager) {
  const { positionals } = parseArgs({
    args,
    allowPositionals: true,
    strict: false,
  });
  const target = resolve(positionals[0] ?? ".");
  if (existsSync(target) && readdirSync(target).length > 0) {
    console.error(`${target} isn't empty.`);
    process.exit(1);
  }

  cpSync(new URL("template", import.meta.url), target, { recursive: true });
  renameSync(join(target, "gitignore"), join(target, ".gitignore"));

  const file = join(target, "package.json");
  const { description, repository, ...json } = JSON.parse(
    readFileSync(file, "utf8"),
  );
  json.name = basename(target);
  json.version = "0.0.0";
  writeFileSync(file, `${JSON.stringify(json, null, 2)}\n`);

  const cd = relative(process.cwd(), target);
  const quoted = cd.includes(" ") ? `"${cd}"` : cd;
  console.log(`Created ${basename(target)}. Next:

${cd ? `  cd ${quoted}\n` : ""}  ${packageManager} install
  ${packageManager} run dev
`);
}
