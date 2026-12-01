# backtickjs.com

The Backtick app's own site, at `https://backtickjs.com`: what the app is, where to get it, and what the stores and the connector directory link to. One of the hosts in `apps/` (see `apps/README.md`). The framework's site is `backtickjs.dev`.

| Path        | Page                                                                                             |
| ----------- | ------------------------------------------------------------------------------------------------ |
| `/`         | What the Backtick app is, how it works and where to get it; the home page Google's sign-in names |
| `/support/` | Getting started, troubleshooting, contact and account deletion                                   |
| `/privacy/` | The privacy policy                                                                               |
| `/terms/`   | The terms of service                                                                             |

It's built as backtickjs.dev is: Hono routes (`src/app.tsx`) whose pages are Solid scripts. `pnpm build` compiles `src/` into `dist/` with `tspc` and writes the CSS (`src/css.ts`); `server.ts` is the Vercel Function; Vercel serves `public/` from its CDN, and keeps each page until the next deploy. `pnpm start` serves it on `http://localhost:4321`, again on each save.

## Setting up

The Vercel project `backtickjs-com`, with this folder as its root directory and the domains `backtickjs.com` and `www.backtickjs.com` (redirected to it). A push to `main` deploys it (see `apps/README.md`, Deploying).
