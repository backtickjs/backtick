# backtickjs.dev

The framework's website and docs, at `https://backtickjs.dev`. One of the hosts in `apps/` (see `apps/README.md`).

It's a Backtick app itself: Hono routes (`src/app.tsx`) whose home page is Solid scripts, bundled and drawn by Solid in the browser. The docs are the Markdown in `content/`, served as plain HTML with nothing to run, so readers, agents and search engines all get the whole page.

`pnpm build` compiles `src/` into `dist/` with `tspc` (the pages are scripts) and writes the CSS from the classes the source uses (`src/css.ts`) and the docs' Markdown with the example files it names as one file (`src/content.ts`). `server.ts` is the Vercel Function, the compiled routes as they are; Vercel serves `public/` from its CDN. Pages aren't cached: each request runs the function, so nothing stale or broken can stick.

`pnpm start` builds and serves it on `http://localhost:4321`, again on each save.

## Setting up

The Vercel project `backtickjs-dev`, with this folder as its root directory and the domain `backtickjs.dev`. A push to `main` deploys it (see `apps/README.md`, Deploying).
