import { html, raw } from "hono/html";
import { chrome } from "../chrome.js";
import { readPage, renderPage } from "../docs.js";
import { toStaticHtml } from "../html.js";

const COMMAND = "npx create-backtick-app@latest my-app --template expo";

// Copies the command, and counts the click in Vercel Analytics.
const SCRIPT = `
const copy = document.querySelector("[data-copy]");
copy.addEventListener("click", async () => {
  window.va("event", { name: "Copy command" });
  await navigator.clipboard.writeText(copy.dataset.copy);
  copy.textContent = "Copied";
  setTimeout(() => (copy.textContent = "Copy"), 1500);
});
`;

const HEADING =
  "text-[clamp(28px,4vw,40px)] leading-[1.1] font-bold tracking-[-0.03em]";

// The README's reasons, in its words.
const BENEFITS = [
  {
    title: "Ship features faster",
    text: "Release each one when it's ready, with no release train to wait for.",
  },
  {
    title: "Instant hotfixes and rollbacks",
    text: "Both are just a deploy. Users get the fix the next time they open the screen.",
  },
  {
    title: "Faster experiments",
    text: html`An A/B test is an
      <code class="font-mono text-[0.9em] text-ink">if</code> on your server. It
      starts when you deploy, so you get results sooner.`,
  },
  {
    title: "Fewer versions to support",
    text: "Every new open gets the latest screen, so old ones don't linger for months.",
  },
];

const EXAMPLE = await renderPage(await readPage("home-example.md"));

// The home page, its whole content in the document like the docs', for
// readers and agents alike. The script only runs the copy button.
export const HOME: string = await toStaticHtml(
  {
    path: "/",
    title: "Backtick.js · Write React Native on your server, ship instantly",
    description:
      "An open-source framework for serving React Native screens from your" +
      " server. Each screen is fetched when it opens, so changes go live as" +
      " soon as you deploy.",
  },
  chrome(
    html`<div class="pt-10 sm:pt-14">
        <h1
          class="max-w-[12.5em] text-[clamp(34px,5.4vw,62px)] leading-[1.05] font-extrabold tracking-[-0.045em] text-balance"
        >
          Write React&nbsp;Native on your server, ship instantly.
        </h1>
        <p class="mt-[26px] max-w-[620px] text-xl leading-[1.55] text-muted">
          Backtick.js is an open-source framework for serving React Native
          screens from your server. Each screen is fetched when it opens, so
          changes go live as soon as you deploy. No app update or restart
          required.
        </p>
        <div
          class="mt-[34px] inline-flex max-w-full items-center gap-3 rounded-full border border-ink py-1.5 pr-1.5 pl-4 font-mono text-[13px] sm:pl-5 sm:text-[15px]"
        >
          <code class="min-w-0 truncate"
            ><span class="text-muted select-none">$ </span>${COMMAND}</code
          >
          <button
            data-copy="${COMMAND}"
            class="flex-none cursor-pointer rounded-full border border-ink bg-ink px-3.5 py-2 font-sans text-sm font-medium text-paper transition hover:opacity-90 sm:px-4"
          >
            Copy
          </button>
        </div>
      </div>
      <section class="pt-14 sm:pt-16">
        <h2 class="${HEADING}">Why Backtick.js?</h2>
        <p class="mt-4 text-lg text-muted">
          A code change can be ready long before it reaches most users.
        </p>
        <picture>
          <source
            media="(prefers-color-scheme: dark)"
            srcset="/images/rollout-dark.svg"
          />
          <img
            src="/images/rollout.svg"
            width="866"
            height="402"
            alt="Line chart: share of traffic on the new version, by days after a deploy. Backtick.js is at 100% from the moment of the deploy, because each screen is fetched from your server when it opens. EAS Update is at about 70% after 1 day, 86% after 2 and 93% after 3, because it downloads first and runs on the next launch. A store release is at about 1% after 1 day, 45% after 2 and 78% after 3, because it waits for review, then for people to update."
            class="mt-8 h-auto w-full max-w-[866px]"
          />
        </picture>
        <ul class="mt-12 grid gap-x-12 gap-y-8 sm:grid-cols-2">
          ${BENEFITS.map(
            ({ title, text }) =>
              html`<li class="max-w-[30rem]">
                <h3 class="font-semibold">${title}</h3>
                <p class="mt-1 text-muted">${text}</p>
              </li>`,
          )}
        </ul>
      </section>
      <section
        class="grid grid-cols-[minmax(0,1fr)] gap-x-12 pt-24 lg:grid-cols-2"
      >
        <div>
          <h2 class="${HEADING}">What it looks like</h2>
          <p class="mt-4 max-w-[30rem] text-lg text-muted">
            A file can mix two kinds of code. Server code runs on your server.
            Client scripts, in
            <code class="font-mono text-[0.9em] text-ink">cs\`…\`</code>, are
            written on the server but run on the client.
          </p>
          <a
            href="/docs/"
            class="mt-7 inline-flex rounded-full border border-ink bg-ink px-[22px] py-[13px] text-[15px] font-semibold text-paper transition hover:opacity-90"
            >Read the docs</a
          >
        </div>
        <div class="mt-4 lg:-mt-6">${raw(EXAMPLE)}</div>
      </section>
      <script type="module">
        ${raw(SCRIPT)};
      </script>`,
  ),
);
