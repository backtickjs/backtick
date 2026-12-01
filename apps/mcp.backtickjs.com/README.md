# mcp.backtickjs.com

The Backtick app's service, at `https://mcp.backtickjs.com`: the server behind the app builder. One of the hosts in `apps/` (see `apps/README.md`); the phone's home is `app.backtickjs.com`, and each app's own host is `<id>.backtickjs.app`. A chat app's model (Claude, ChatGPT) calls its MCP tools to make an app for the user's phone, writing Backtick.js code; this server type-checks the code in a sandbox and stores each clean version in Supabase. It's private and deploys to Vercel as the project `mcp-backtickjs-com`, linked from this folder.

## Where the code runs

| Runs in             | Files                           | What it does                                                                                                                                  |
| ------------------- | ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| The Vercel Function | `src/index.ts`, `src/function/` | The MCP endpoint: the tools, the store and the client that drives the sandbox, and the pages. It holds the secrets.                           |
| The browser         | `web/src/`                      | The pages' scripts, which the function bundles and Solid draws.                                                                               |
| A Vercel Sandbox    | `sandbox/`                      | A server on localhost that type-checks an `App.tsx` and compiles its release. The model's code is in it, so it has no secrets and no network. |
| This machine        | `scripts/`, `test/`             | The snapshot, timing and dev scripts, and the tests.                                                                                          |

Each user gets one sandbox, `build-<user>-<snapshot>`, made from a snapshot of the sandbox package (`sandbox/`: its own `package.json`, with the phone's packages at the shell's versions, its server and its tests) and kept for 10 minutes after its last call. `new_app` makes it in the background, so the first `save_app` finds it warm. Its name includes the snapshot, so after a new snapshot no one's sandbox from the old one is reused.

`web/` holds the one page people see here: the consent page, where a user allows an assistant. The website and the privacy policy are backtickjs.com's. They're Backtick.js scripts drawn with Solid, so `web/` has its own `package.json`, naming `@backtickjs/jsx-solid/plugin`, beside this package's React and Expo plugins for the apps. `pnpm build` compiles them with `tspc` into `web/dist/`, which Vercel runs before bundling the function; the function imports `web/dist/`, bundles each page on its first request, and serves it from memory after.

`supabase/migrations/` holds the database's schema: `apps` (made by an app's first save, with its title) and `versions` (one per clean `save_app`, numbered from 1), and `checks` (one per `save_app`, with its errors and warnings; a failed check keeps the source it checked, and is deleted after 30 days).

## The tools

| Tool       | Takes                 | Returns                                                                                                                |
| ---------- | --------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `new_app`  | nothing               | A new app's id and the starter `App.tsx` (`src/function/starter.ts`) to edit. Saves nothing, so it's marked read-only. |
| `get_app`  | `id`                  | The latest saved version's number and source                                                                           |
| `save_app` | `id`, `title`, `code` | The type errors to fix, or the new version's number with any warnings. The first save creates the app.                 |

An error stops the save; a warning, such as a regex escaped as if in a string, goes back with the saved version.

An app is a Hono server whose routes answer with `render()` from `@backtickjs/bundler`; its default export is the server, which `save_app` checks. The app is one screen, its `/`: a React Navigation stack whose pages are the server's other routes, each fetched with `$runtime` as it opens (the starter, `src/function/starter.ts`). Each save stores the version's source and its release, the app compiled and bundled into one module (`sandbox/src/compile.ts`), in `versions.compiled`. Nothing here answers the phone: it opens an app at the app's own host, `https://<id>.backtickjs.app/<path>`, whose Worker (`apps/backtickjs.app`) runs the latest release.

## Setting up

Link the Vercel project and the Supabase project from this folder:

```sh
vercel link
pnpm exec supabase login
pnpm exec supabase link
```

The function reads these environment variables, set in the Vercel project for production and development, then pulled into `.env.local` with `vercel env pull`:

| Variable                    | What it is                                                                      |
| --------------------------- | ------------------------------------------------------------------------------- |
| `SUPABASE_URL`              | The project's URL, `https://<ref>.supabase.co`, with nothing after it           |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase's secret key. It bypasses row-level security: keep it in the function. |
| `SUPABASE_PUBLISHABLE_KEY`  | Supabase's publishable key, for the consent page. Safe in a browser.            |

`VERCEL_OIDC_TOKEN`, which `vercel env pull` also writes, lets the scripts drive sandboxes from this machine. It expires within hours; pull again when a script reports an authentication error.

Vercel stores sensitive variables for production only, so `SUPABASE_SERVICE_ROLE_KEY` is added to `.env.local` by hand.

## Signing in

A host signs its user in with OAuth, and Supabase is the authorization server: The endpoint answers a request without a valid token with a 401 that points to `/.well-known/oauth-protected-resource`, which names Supabase. A host registers itself with Supabase, sends the user to sign in and allow it, and sends the user's access token with each call. The function checks the token against Supabase's public keys, and its user owns the apps saved with it.

Supabase is set up for it in its dashboard:

- Authentication → Sign In / Providers: Apple, Google and email, as the Backtick app signs in (`apps/auth.backtickjs.com`), so the same account connects to Claude whichever one a user picked. The consent page offers all three.
- Authentication → OAuth Server: enabled, with dynamic registration, and the authorization path `/oauth/consent`, the page `web/src/Consent.tsx` draws.
- Authentication → URL Configuration: the Site URL `https://mcp.backtickjs.com`, and the redirect URLs `https://mcp.backtickjs.com/oauth/consent` and `https://auth.backtickjs.com/authorize**` (the Backtick app's sign-in, `apps/auth.backtickjs.com`). Supabase sends users to the Site URL's consent page wherever the MCP server runs, a laptop included.

The reviewers' account (stores and connector directory) signs in with a fixed code instead of an emailed one: `BACKTICK_REVIEW_EMAIL` and `BACKTICK_REVIEW_CODE`, the same as on `auth.backtickjs.com`, set only while a review is in progress. The consent page tries an emailed code first, then `/oauth/review-code`, which answers with a one-time sign-in for that account only.

In Claude.ai, the connector signs in with **Register automatically**: Supabase doesn't read Claude's published identity (CIMD).

## Running it locally

```sh
pnpm dev
```

It serves the function at `http://localhost:3000`, against the real sandbox and the real database. To use it from Claude Code, which signs in through Supabase on first use:

```sh
claude mcp add --transport http backtick http://localhost:3000
```

`pnpm test` checks the imports, the typecheck, the releases and the sandbox's server on this machine, with no Vercel or Supabase calls.

`node --env-file=.env.local scripts/e2e.ts` runs the whole flow against `https://mcp.backtickjs.com`, or `BASE`, checking each step and exiting 1 if one fails: the tools as a host calls them, then the screens as a phone fetches them, through `https://<id>.backtickjs.app`. Run it after a release and after a deploy. It signs in as `test@backtickjs.app` through `scripts/testUser.ts`, with a one-time code Supabase's admin API makes, sending no email, which only the service role's key can ask for; the first run makes the user, and the user keeps one app, `E2E`, saved again on every run. The phone's half needs auth.backtickjs.com's signing key, `BACKTICK_SIGNING_JWK` as Vercel has it, to make the phone's tokens; without it, it's skipped.

## Changing the schema

Write a migration, then apply it:

```sh
pnpm exec supabase migration new <name>
pnpm exec supabase db push
```

Don't change tables from Supabase's SQL editor: the database and `supabase/migrations/` would disagree.

## Releasing

The sandbox installs `@backtickjs/*` from npm, so a change to them or to `sandbox/` reaches users only through a new snapshot. In this order:

1. Release the `@backtickjs/*` packages, if they changed, and wait until `npm view @backtickjs/compiler version` shows the new version. The sandbox names versions already on npm, not the workspace's (`scripts/checkVersions.mjs` leaves it out), so a release doesn't touch it: it moves to the new version here, by setting its `@backtickjs/*` dependencies to it.
2. After a change to `sandbox/package.json`, write its lockfile, which the snapshot installs exactly (`npm ci`):

   ```sh
   node scripts/lock.ts
   ```

3. Make a snapshot. It records its id in `snapshot.json`, with a hash of the files it was made from (`scripts/sandboxFiles.ts`), and the function starts sandboxes from the snapshot that file names:

   ```sh
   node --env-file=.env.local scripts/snapshot.ts
   ```

4. Check it: the four timings print, and the starter's typecheck prints `{ errors: [], warnings: [] }`.

   ```sh
   node --env-file=.env.local scripts/time.ts
   ```

5. Commit `snapshot.json` with the change to `sandbox/` and its lockfile, and push: a push to `main` deploys the function (see `apps/README.md`, Deploying). A change to `sandbox/` without a new snapshot, or to its `package.json` without a new lockfile, fails `pnpm test`, so CI holds it back. Sandboxes from the old snapshot aren't reused, and time out on their own. A change that adds a package or a file belongs in a pull request first, whose preview tries it.

6. Delete the previous snapshot once the new one has served for a while. Snapshots don't expire, and storage is billed.

A change to `src/function/` alone needs only the push.
