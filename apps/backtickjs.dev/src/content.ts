// The docs' sources as one file beside the build, for docs.ts to read: each
// page's Markdown in content/, and every template file it names, from the
// repo's templates/. One file the function reads, so Vercel includes it, and
// no template is compiled as the site's code.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { INCLUDE } from "./includes.js";

const content = fileURLToPath(new URL("../content/", import.meta.url));
const templates = fileURLToPath(
  new URL("../../../templates/", import.meta.url),
);
const files: Record<string, string> = {};
for (const page of await readdir(content)) {
  if (!page.endsWith(".md")) {
    continue;
  }
  const source = await readFile(join(content, page), "utf8");
  files[page] = source;
  for (const [, , path, before] of source.matchAll(INCLUDE)) {
    for (const file of before === undefined ? [path!] : [path!, before]) {
      files[`templates/${file}`] = await readFile(
        join(templates, file),
        "utf8",
      );
    }
  }
}
await writeFile(
  new URL("content.json", import.meta.url),
  JSON.stringify(files),
);
