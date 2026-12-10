# backtickjs.dev

The framework's website and docs, at `https://backtickjs.dev`.

It's a Hono app (`src/app.tsx`). The home page and the docs (the Markdown in `content/`) are served as plain HTML, so readers, agents and search engines all get the whole page; the home page's small script only adds the copy buttons and the network log. The 404 page is a Backtick.js app itself: Solid scripts, bundled and drawn by Solid in the browser.

`pnpm build` compiles `src/` into `dist/` with `tspc` (the pages are scripts) and writes the CSS from the classes the source uses (`src/css.ts`) and the docs' Markdown with the example files it names as one file (`src/content.ts`). `server.ts` is the Vercel Function, the compiled routes as they are; Vercel serves `public/` from its CDN. Pages aren't cached: each request runs the function, so nothing stale or broken can stick.

`pnpm start` builds and serves it on `http://localhost:4321`, again on each save.

## Setting up

The Vercel project `backtickjs-dev`, with this folder as its root directory and the domain `backtickjs.dev`. A push to `main` deploys it when this folder, a workspace package it depends on, or its part of the lockfile changed (the `ignoreCommand` in `vercel.json`), and it goes live once CI's `check` passes on that commit.
