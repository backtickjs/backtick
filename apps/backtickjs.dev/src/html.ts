import { bundler } from "@backtickjs/bundler";
import { readFile } from "node:fs/promises";
import { ORIGIN, type Page, urlOf } from "./pages.js";

// In development, a map into the host files in each bundle, for devtools.
const sourcemap = process.env.NODE_ENV === "production" ? undefined : "inline";

// The page's CSS, made by the build from the classes the source uses (css.ts).
const STYLE = await readFile(new URL("style.css", import.meta.url), "utf8");

// What search results and link previews show for a page, and where it lives.
type Meta = { path: string | null; title: string; description: string };

// A page drawn in the browser: its component, bundled and drawn by Solid.
export async function toHtml(page: Page): Promise<string> {
  const bundle = await bundler.build({
    input: page.Page,
    modules: {
      "solid-js": "1.9.17",
      "solid-js/store": "1.9.17",
      "solid-js/web": "1.9.17",
    },
  });
  const { code } = bundle.generate({ sourcemap });
  return documentOf(
    page,
    `<div id="app"></div>
    <script type="importmap">
      {
        "imports": {
          "@backtickjs/core": "https://cdn.jsdelivr.net/npm/@backtickjs/core@0.11.0/+esm",
          "solid-js": "https://cdn.jsdelivr.net/npm/solid-js@1.9.17/dist/solid.js",
          "solid-js/web": "https://cdn.jsdelivr.net/npm/solid-js@1.9.17/web/dist/web.js",
          "solid-js/store": "https://cdn.jsdelivr.net/npm/solid-js@1.9.17/store/dist/store.js"
        }
      }
    </script>
    <script type="text/plain" id="bundle">${code}</script>
    <script type="module">
      import { createRuntime } from "@backtickjs/core";
      import * as Solid from "solid-js";
      import * as SolidStore from "solid-js/store";
      import * as SolidWeb from "solid-js/web";

      const runtime = createRuntime({
        moduleMap: {
          "solid-js": Solid,
          "solid-js/store": SolidStore,
          "solid-js/web": SolidWeb,
        },
        installedPackages: {
          "solid-js": "1.9.17",
        },
        load: async (input, init, runtime) => {
          const response = await runtime.fetch(input, init);
          return runtime.exec(await response.text());
        },
      });

      const bundle = document.getElementById("bundle");
      const page = await runtime.exec(bundle.textContent);

      const app = document.getElementById("app");
      SolidWeb.render(page, app);
    </script>`,
  );
}

// A page served as HTML, its whole content in the document: nothing to run.
export async function toStaticHtml(
  meta: Meta,
  body: string | Promise<string>,
): Promise<string> {
  return documentOf(meta, await body);
}

// A page's document around its body, with what search results and link
// previews show for it.
function documentOf({ path, title, description }: Meta, body: string): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="light dark">
    <title>${title}</title>
    <meta name="description" content="${description}">
    ${
      path === null
        ? `<meta name="robots" content="noindex">`
        : `<link rel="canonical" href="${urlOf(path)}">`
    }
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Backtick.js">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${description}">
    <meta property="og:image" content="${ORIGIN}/og.png">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="Backtick.js: fully server-driven React Native.">
    <meta name="twitter:card" content="summary_large_image">
    <link rel="icon" href="/favicon.png" sizes="32x32" type="image/png">
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="apple-touch-icon" href="/apple-touch-icon.png">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap">
    <style>${STYLE}</style>
    <script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };</script>
    <script defer src="/_vercel/insights/script.js"></script>
  </head>
  <body>
    ${body}
  </body>
</html>`;
}
