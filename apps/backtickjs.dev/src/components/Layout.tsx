import { cs } from "@backtickjs/core";
import type { JSX } from "solid-js";
import { GitHubMark } from "./GitHubMark.js";
import { Logo } from "./Logo.js";

// The chrome every page is drawn in.
export const Layout = cs`(props: { children: JSX.Element }) => (
  <div class="mx-auto box-border flex min-h-screen max-w-[1200px] flex-col px-6 text-[17px] leading-relaxed">
    <header class="flex items-center justify-between gap-6 py-7">
      {/* The logo and the GitHub mark carry no text, so their links say what
          they are for anyone not looking at them. */}
      <a href="/" aria-label="Backtick.js" class="flex text-ink">
        <$Logo />
      </a>
      <nav class="flex items-center gap-5 whitespace-nowrap text-[15px] font-medium">
        <a href="/docs/" class="no-underline">
          Docs
        </a>
        <a
          href="https://github.com/backtickjs/backtick"
          aria-label="GitHub"
          class="flex"
        >
          <$GitHubMark />
        </a>
      </nav>
    </header>

    <main class="flex flex-1 flex-col justify-center">{props.children}</main>

    <footer class="mt-12 border-t border-line pt-7 pb-10 text-sm text-muted">
      <nav class="flex flex-wrap justify-between gap-x-5 gap-y-2">
        {/* The Backtick app, made with the framework. */}
        <a href="https://backtickjs.com">backtickjs.com</a>
        <span class="flex flex-wrap gap-x-5 gap-y-2">
          <a href="/docs/">Docs</a>
          <a href="https://github.com/backtickjs/backtick">GitHub</a>
        </span>
      </nav>
    </footer>
  </div>
)`;
