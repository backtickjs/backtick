import { cs } from "@backtickjs/core";
import type { DocsLink, DocsSection } from "../docs.js";
import { Layout } from "./Layout.js";

// Every docs page, by section, the one open marked.
const DocsNav = cs`(props: { sections: DocsSection[]; path: string }) => (
  <nav class="grid gap-7 text-[15px]">
    {props.sections.map((section) => (
      <div>
        <p class="mb-2 font-mono text-xs tracking-[0.12em] text-muted uppercase">
          {section.name}
        </p>
        <ul class="grid gap-0.5">
          {section.pages.map((page) => (
            <li>
              <a
                href={page.path}
                class={
                  "block rounded-lg px-3 py-1.5 no-underline " +
                  (page.path === props.path
                    ? "bg-wash font-medium text-react"
                    : "text-ink hover:bg-wash")
                }
              >
                {page.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </nav>
)`;

// A docs page: the sections beside it, and the pages before and after it
// below. Its body is Markdown
// rendered to HTML on the server.
export const DocsLayout = cs`(props: {
  sections: DocsSection[];
  path: string;
  title: string;
  description: string;
  previous: DocsLink | null;
  next: DocsLink | null;
  html: string;
}) => (
  <$Layout>
    <div class="grid grid-cols-[minmax(0,1fr)] gap-10 pt-4 lg:grid-cols-[210px_minmax(0,1fr)]">
      <aside class="max-lg:hidden">
        <div class="sticky top-6">
          <$DocsNav sections={props.sections} path={props.path} />
        </div>
      </aside>
      <details class="rounded-xl border border-line lg:hidden">
        <summary class="cursor-pointer px-4 py-3 font-medium">Menu</summary>
        <div class="px-1 pb-4">
          <$DocsNav sections={props.sections} path={props.path} />
        </div>
      </details>

      <article class="min-w-0">
        <h1 class="max-w-[42rem] text-[clamp(32px,5vw,44px)] leading-[1.1] font-bold tracking-[-0.03em]">
          {props.title}
        </h1>
        <p class="mt-4 max-w-[42rem] text-lg text-muted">{props.description}</p>
        <div class="docs-prose" innerHTML={props.html} />

        <nav class="mt-16 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
          {props.previous === null ? (
            <span />
          ) : (
            <a
              href={props.previous.path}
              class="rounded-2xl border border-line px-5 py-4 no-underline hover:border-react/40"
            >
              <span class="block text-sm text-muted">Previous</span>
              <span class="font-medium">{props.previous.title}</span>
            </a>
          )}
          {props.next === null ? null : (
            <a
              href={props.next.path}
              class="rounded-2xl border border-line px-5 py-4 text-right no-underline hover:border-react/40"
            >
              <span class="block text-sm text-muted">Next</span>
              <span class="font-medium">{props.next.title}</span>
            </a>
          )}
        </nav>
      </article>
    </div>
  </$Layout>
)`;
