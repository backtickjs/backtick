import { readFileSync } from "node:fs";

const manifest = JSON.parse(
  readFileSync("dist/client/.vite/manifest.json", "utf8"),
) as Record<string, { file: string; css?: string[] }>;

export function asset(entry: string): { script: string; styles: string[] } {
  const { file, css = [] } = manifest[entry]!;
  return { script: `/${file}`, styles: css.map((style) => `/${style}`) };
}
