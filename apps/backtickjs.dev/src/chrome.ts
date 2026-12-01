import { html } from "hono/html";
import type { HtmlEscapedString } from "hono/utils/html";
import { GITHUB_PATH, LOGO_HEIGHT, LOGO_PATHS, LOGO_WIDTH } from "./marks.js";

// The chrome of a page served as HTML, as components/Layout.tsx draws it for
// a page drawn in the browser: the logo and links above, the footer below.
export function chrome(
  body: HtmlEscapedString | Promise<HtmlEscapedString>,
): HtmlEscapedString | Promise<HtmlEscapedString> {
  return html`<div
    class="mx-auto box-border flex min-h-screen max-w-[1200px] flex-col px-6 text-[17px] leading-relaxed"
  >
    <header class="flex items-center justify-between gap-6 py-7">
      <a href="/" aria-label="Backtick.js" class="flex text-ink"
        >${logo(172)}</a
      >
      <nav
        class="flex items-center gap-5 whitespace-nowrap text-[15px] font-medium"
      >
        <a href="/docs/" class="no-underline">Docs</a>
        <a
          href="https://github.com/backtickjs/backtick"
          aria-label="GitHub"
          class="flex"
          >${githubMark(24)}</a
        >
      </nav>
    </header>
    <main class="flex flex-1 flex-col">${body}</main>
    <footer class="mt-12 border-t border-line pt-7 pb-10 text-sm text-muted">
      <nav class="flex flex-wrap justify-between gap-x-5 gap-y-2">
        <a href="https://backtickjs.com">backtickjs.com</a>
        <span class="flex flex-wrap gap-x-5 gap-y-2">
          <a href="/docs/">Docs</a>
          <a href="https://github.com/backtickjs/backtick">GitHub</a>
        </span>
      </nav>
    </footer>
  </div>`;
}

function logo(width: number): HtmlEscapedString | Promise<HtmlEscapedString> {
  const height = Math.round((width * LOGO_HEIGHT) / LOGO_WIDTH);
  return html`<svg
    width="${width}"
    height="${height}"
    class="block h-auto"
    viewBox="0 0 ${LOGO_WIDTH} ${LOGO_HEIGHT}"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    ${LOGO_PATHS.map((d) => html`<path d="${d}" />`)}
  </svg>`;
}

function githubMark(
  size: number,
): HtmlEscapedString | Promise<HtmlEscapedString> {
  return html`<svg
    width="${size}"
    height="${size}"
    class="block"
    viewBox="0 0 16 16"
    fill="currentColor"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="${GITHUB_PATH}" />
  </svg>`;
}
