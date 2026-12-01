import { cs } from "@backtickjs/core";
import type { JSX } from "solid-js";

// The frame every page is drawn in: the page, then the footer. At least a
// screen tall, so a short page's content can center in it and the footer sits
// at the bottom. Each page shows the app's icon above its own title.
export const Layout = cs`(props: { children: JSX.Element }) => (
  <div class="mx-auto box-border flex min-h-svh max-w-[1200px] flex-col px-6 text-[17px] leading-relaxed">
    <main class="flex flex-1 flex-col">{props.children}</main>

    <footer class="mt-8 border-t border-line pt-7 pb-10 text-sm text-muted">
      <nav class="flex flex-wrap justify-between gap-x-5 gap-y-2">
        {/* Backtick.js, the framework behind the app, for developers. */}
        <a href="https://backtickjs.dev">backtickjs.dev</a>
        <span class="flex flex-wrap gap-x-5 gap-y-2">
          <a href="/support/">Support</a>
          <a href="/privacy/">Privacy</a>
          <a href="/terms/">Terms</a>
        </span>
      </nav>
    </footer>
  </div>
)`;
