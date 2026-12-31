import { html, raw } from "hono/html";
import type { HtmlEscapedString } from "hono/utils/html";
import { chrome } from "../chrome.js";
import { toStaticHtml } from "../html.js";
import {
  type DocsLink,
  type DocsSection,
  readPage,
  renderPage,
} from "../docs.js";

// A docs page, its body Markdown in `content/`.
type Entry = DocsLink & { description: string; file: string };

// The sidebar, in reading order.
const ENTRIES: { name: string; pages: Entry[] }[] = [
  {
    name: "Get started",
    pages: [
      {
        path: "/docs/",
        title: "Quick start",
        description: "Create an app with Backtick.js and run it on your phone.",
        file: "quick-start.md",
      },
      {
        path: "/docs/how-it-works/",
        title: "How it works",
        description: "How a screen gets from your server to the app.",
        file: "how-it-works.md",
      },
      {
        path: "/docs/ship-a-change/",
        title: "Ship a change",
        description:
          "When to deploy your server, send an over-the-air update or release a new build.",
        file: "ship-a-change.md",
      },
    ],
  },
  {
    name: "Learn",
    pages: [
      {
        path: "/docs/server-and-client-code/",
        title: "Server and client code",
        description:
          "What runs on your server, what runs in the app, and how values go from one to the other.",
        file: "server-and-client-code.md",
      },
    ],
  },
];

const SECTIONS: DocsSection[] = ENTRIES.map((section) => ({
  name: section.name,
  pages: section.pages.map(({ path, title }) => ({ path, title })),
}));

const ORDER = SECTIONS.flatMap((section) => section.pages);

// Each docs page as its whole HTML document, made once as the server starts:
// everything on it is in the document, for readers, agents and search engines
// alike, and nothing runs in the browser.
export const QUICK_START: string = await docsPage("/docs/");
export const HOW_IT_WORKS: string = await docsPage("/docs/how-it-works/");
export const SHIP_A_CHANGE: string = await docsPage("/docs/ship-a-change/");
export const SERVER_AND_CLIENT_CODE: string = await docsPage(
  "/docs/server-and-client-code/",
);

// The docs page at `path`, with the sidebar beside it and the pages before
// and after it in the sidebar's order below.
async function docsPage(path: string): Promise<string> {
  const entries = ENTRIES.flatMap((section) => section.pages);
  const index = entries.findIndex((entry) => entry.path === path);
  const entry = entries[index];
  if (entry === undefined) {
    throw new Error(`The sidebar has no docs page at ${path}.`);
  }
  const { title, description } = entry;
  const previous = ORDER[index - 1] ?? null;
  const next = ORDER[index + 1] ?? null;
  const article = await renderPage(await readPage(entry.file));
  return toStaticHtml(
    { path, title: `Backtick.js · ${title}`, description },
    chrome(
      html`<div
        class="grid grid-cols-[minmax(0,1fr)] gap-10 pt-4 lg:grid-cols-[210px_minmax(0,1fr)]"
      >
        <aside class="max-lg:hidden">
          <div class="sticky top-6">${nav(path)}</div>
        </aside>
        <details class="rounded-xl border border-line lg:hidden">
          <summary class="cursor-pointer px-4 py-3 font-medium">Menu</summary>
          <div class="px-1 pb-4">${nav(path)}</div>
        </details>
        <article class="min-w-0">
          <h1
            class="max-w-[42rem] text-[clamp(32px,5vw,44px)] leading-[1.1] font-bold tracking-[-0.03em]"
          >
            ${title}
          </h1>
          <div class="docs-prose">${raw(article)}</div>
          <nav
            class="mt-16 grid gap-4 border-t border-line pt-8 sm:grid-cols-2"
          >
            ${previous === null
              ? html`<span></span>`
              : html`<a
                  href="${previous.path}"
                  class="rounded-2xl border border-line px-5 py-4 no-underline hover:border-react/40"
                  ><span class="block text-sm text-muted">Previous</span
                  ><span class="font-medium">${previous.title}</span></a
                >`}
            ${next === null
              ? ""
              : html`<a
                  href="${next.path}"
                  class="rounded-2xl border border-line px-5 py-4 text-right no-underline hover:border-react/40"
                  ><span class="block text-sm text-muted">Next</span
                  ><span class="font-medium">${next.title}</span></a
                >`}
          </nav>
        </article>
      </div>`,
    ),
  );
}

// Every docs page, by section, the one open marked.
function nav(path: string): HtmlEscapedString | Promise<HtmlEscapedString> {
  return html`<nav class="grid gap-7 text-[15px]">
    ${SECTIONS.map(
      (section) =>
        html`<div>
          <p
            class="mb-2 font-mono text-xs tracking-[0.12em] text-muted uppercase"
          >
            ${section.name}
          </p>
          <ul class="grid gap-0.5">
            ${section.pages.map(
              (page) =>
                html`<li>
                  <a
                    href="${page.path}"
                    class="${"block rounded-lg px-3 py-1.5 no-underline " +
                    (page.path === path
                      ? "bg-wash font-medium text-react"
                      : "text-ink hover:bg-wash")}"
                    >${page.title}</a
                  >
                </li>`,
            )}
          </ul>
        </div>`,
    )}
  </nav>`;
}
