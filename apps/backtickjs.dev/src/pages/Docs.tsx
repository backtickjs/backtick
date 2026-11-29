import { cs } from "@backtickjs/core";
import { DocsLayout } from "../components/DocsLayout.js";
import {
  type DocsLink,
  type DocsSection,
  readPage,
  renderPage,
} from "../docs.js";
import type { Page } from "../pages.js";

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
        description:
          "Add Backtick.js to a React Native app and draw a screen from your server.",
        file: "quick-start.md",
      },
    ],
  },
];

const SECTIONS: DocsSection[] = ENTRIES.map((section) => ({
  name: section.name,
  pages: section.pages.map(({ path, title }) => ({ path, title })),
}));

const ORDER = SECTIONS.flatMap((section) => section.pages);

export const DOCS_PAGES: (Page & { path: string; markdown: string })[] =
  await Promise.all(
    ENTRIES.flatMap((section) => section.pages).map(async (entry, index) => {
      const { path, title, description } = entry;
      const previous = ORDER[index - 1] ?? null;
      const next = ORDER[index + 1] ?? null;
      const html = await renderPage(await readPage(entry.file, "html"));
      const source = await readPage(entry.file, "markdown");
      return {
        path,
        title: `Backtick.js · ${title}`,
        description,
        markdown: `# ${title}\n\n${description}\n\n${source}`,
        Page: cs`() => (
          <$DocsLayout
            sections={$SECTIONS}
            path={$path}
            title={$title}
            description={$description}
            previous={$previous}
            next={$next}
            html={$html}
          />
        )`,
      };
    }),
  );
