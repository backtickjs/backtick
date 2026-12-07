import { readFileSync } from "node:fs";

const manifest = JSON.parse(
  readFileSync("dist/client/.vite/manifest.json", "utf8"),
) as Record<string, { file: string }>;

export function asset(entry: string): string {
  return `/${manifest[entry]!.file}`;
}
