import { html, raw } from "hono/html";
import { chrome } from "../chrome.js";
import { toStaticHtml } from "../html.js";

const COMMAND = "npx create-expo-app@latest -t @backtickjs/template-expo";
const PROMPT =
  "Create a new Backtick.js app by following https://backtickjs.dev/docs/";

// Each screen's request in the recording, in seconds: sent as the app starts
// or on a tap, then 200 ms of loading. Sizes are the bundles' gzipped sizes,
// measured on the TV Shows app.
const REQUESTS = [
  { start: 0.87, end: 1.07, path: "/", kb: 12 },
  { start: 2.93, end: 3.13, path: "/show/82", kb: 10 },
  { start: 5.4, end: 5.6, path: "/person/14072", kb: 3 },
];

// Copies a button's text and counts the click in Vercel Analytics. Lights each
// request as the video makes it, reading the time every frame (timeupdate
// fires only every ~250 ms).
const SCRIPT = `
for (const button of document.querySelectorAll("[data-copy]")) {
  const label = button.textContent;
  button.addEventListener("click", async () => {
    window.va("event", { name: button.dataset.event });
    await navigator.clipboard.writeText(button.dataset.copy);
    button.textContent = "Copied";
    setTimeout(() => (button.textContent = label), 1500);
  });
}

const video = document.querySelector("video");
const requests = [...document.querySelectorAll(".request")].map((row) => ({
  row,
  size: row.lastElementChild,
  text: row.lastElementChild.textContent,
  start: Number(row.dataset.start),
  end: Number(row.dataset.end),
}));
const tick = () => {
  const time = video.currentTime;
  for (const { row, size, text, start, end } of requests) {
    const loading = time >= start && time <= end;
    row.style.visibility = time >= start ? "visible" : "hidden";
    row.classList.toggle("network-loading", loading);
    size.textContent = loading ? "" : text;
  }
  requestAnimationFrame(tick);
};
requestAnimationFrame(tick);
`;

// The home page, its whole content in the document like the docs', for
// readers and agents alike. The script only adds the copy buttons and the
// log following the video.
export const HOME: string = await toStaticHtml(
  {
    path: "/",
    title: "Backtick.js · Fully server-driven React Native",
    description:
      "Fully server-driven React Native. Next.js for mobile. Ship your" +
      " React Native app as fast as a website, and keep it fully native.",
  },
  chrome(
    html`<div
        class="my-auto grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[minmax(0,1fr)_auto]"
      >
        <div>
          <h1
            class="max-w-[12.5em] text-[clamp(34px,6.4vw,72px)] leading-[1.02] font-extrabold tracking-[-0.045em]"
          >
            Fully
            <span class="text-shine whitespace-nowrap">server-driven</span>
            React&nbsp;Native.
          </h1>
          <p class="mt-[26px] max-w-[720px] text-xl leading-[1.55] text-muted">
            Next.js for mobile. Ship your React Native app as fast as a website,
            and keep it fully native.
          </p>
          <div class="mt-[34px] flex flex-wrap gap-3">
            <div
              class="inline-flex max-w-full items-center gap-3 rounded-full border border-ink py-1.5 pr-1.5 pl-4 font-mono text-[13px] sm:pl-5 sm:text-[15px]"
            >
              <code class="scrollbar-none overflow-x-auto whitespace-nowrap"
                ><span class="text-muted select-none">$ </span>${COMMAND}</code
              >
              <button
                data-copy="${COMMAND}"
                data-event="Copy command"
                class="flex-none cursor-pointer rounded-full border border-ink bg-ink px-3.5 py-2 font-sans text-sm font-medium text-paper transition hover:opacity-90 sm:px-4"
              >
                Copy
              </button>
            </div>
            <button
              data-copy="${PROMPT}"
              data-event="Copy prompt"
              class="inline-flex cursor-pointer items-center rounded-full border border-ink px-[22px] py-[13px] font-sans text-[15px] font-semibold text-ink transition hover:-translate-y-px hover:shadow-lg"
            >
              Copy prompt
            </button>
          </div>
        </div>
        <!-- The TV Shows app, made with Backtick.js, and the requests it makes. -->
        <div class="relative mx-auto">
          <div class="phone mx-auto">
            <video
              src="/videos/tv-shows.mp4"
              autoplay
              muted
              loop
              playsinline
            ></video>
          </div>
          <div
            class="relative left-1/2 z-10 -mt-12 w-[min(320px,calc(100vw-32px))] -translate-x-1/2 lg:absolute lg:-bottom-14 lg:-left-40 lg:mt-0 lg:w-72 lg:translate-x-0"
          >
            <div
              class="overflow-hidden rounded-xl border border-white/15 bg-code font-mono text-[13px] text-code-ink shadow-[0_16px_40px_-12px_rgb(0_0_0/0.45)]"
            >
              <div class="border-b border-code-line px-4">
                <span
                  class="inline-block border-b-2 border-[#0891b2] py-1.5 text-code-ink"
                  >Network</span
                >
              </div>
              <div class="min-h-[88px] py-2">
                ${REQUESTS.map(
                  (request) =>
                    html`<div
                      data-start="${request.start}"
                      data-end="${request.end}"
                      class="request grid grid-cols-[3ch_1fr_auto] gap-3 px-4 leading-6"
                    >
                      <span class="text-zinc-400">GET</span>
                      <span class="truncate">${request.path}</span>
                      <span class="text-right text-zinc-400"
                        >${request.kb} kB of JS</span
                      >
                    </div>`,
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <script type="module">
        ${raw(SCRIPT)};
      </script>`,
  ),
);
