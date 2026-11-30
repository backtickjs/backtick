import { cs } from "@backtickjs/core";

// Above a page's title, off the home page: whose page this is, and the way back
// to it. These pages are mostly reached from elsewhere (the App Store, the app,
// a search), so the name says what the icon alone can't.
export const HomeLink = cs`() => (
  <div class="mb-6 flex">
    <a
      href="/"
      class="inline-flex items-center gap-1.5 text-[15px] font-medium text-muted hover:text-ink"
    >
      <span aria-hidden="true">‹</span>
      <img
        src="/backtick-icon.webp"
        alt=""
        width={20}
        height={20}
        class="block rounded-[22.5%] ring-1 ring-line"
      />
      Backtick
    </a>
  </div>
)`;
