import { cs } from "@backtickjs/core";
import { For } from "solid-js" with { backtick: "client" };

// Each screen's request in the recording, in seconds: sent as the app starts
// or on a tap, then 200 ms of loading. Sizes are the bundles'
// gzipped sizes, measured on the TV Shows app.
const REQUESTS = [
  { start: 0.87, end: 1.07, path: "/", kb: 12 },
  { start: 2.93, end: 3.13, path: "/show/82", kb: 10 },
  { start: 5.4, end: 5.6, path: "/person/14072", kb: 3 },
];

// The phone's requests, a row each as the recording makes it, lit while it loads.
export const NetworkLog = cs`(props: { time: number }) => (
  <div class="overflow-hidden rounded-xl border border-white/15 bg-code font-mono text-[13px] text-code-ink shadow-[0_16px_40px_-12px_rgb(0_0_0/0.45)]">
    {/* A tab bar like DevTools', on its Network tab. */}
    <div class="border-b border-code-line px-4">
      <span class="inline-block border-b-2 border-[#0891b2] py-1.5 text-code-ink">
        Network
      </span>
    </div>
    <div class="min-h-[88px] py-2">
      <$For each={$REQUESTS}>
        {(request) => {
          const loading = () =>
            props.time >= request.start && props.time <= request.end;
          return (
            <div
              class="grid grid-cols-[3ch_1fr_auto] gap-3 px-4 leading-6"
              classList={{ "network-loading": loading() }}
              style={{
                visibility: props.time >= request.start ? "visible" : "hidden",
              }}
            >
              <span class="text-zinc-400">GET</span>
              <span class="truncate">{request.path}</span>
              <span class="text-right text-zinc-400">
                {loading() ? "" : request.kb + " kB of JS"}
              </span>
            </div>
          );
        }}
      </$For>
    </div>
  </div>
)`;
