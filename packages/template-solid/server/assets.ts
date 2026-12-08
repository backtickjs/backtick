import { readFileSync } from "node:fs";

// The client's files, as the page links them: in development the source,
// which Vite serves; built, the file the build names in its manifest.
export function asset(entry: string): string {
  if (import.meta.env.DEV) {
    return `/${entry}`;
  }
  manifest ??= JSON.parse(
    readFileSync("dist/client/.vite/manifest.json", "utf8"),
  ) as Record<string, { file: string }>;
  return `/${manifest[entry]!.file}`;
}

let manifest: Record<string, { file: string }> | undefined;
