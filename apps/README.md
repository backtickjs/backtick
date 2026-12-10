# apps

What's built here and never published to npm: Backtick.js's website and its editor extension.

| Folder                                 | Serves                   | What it is                                                                                   |
| -------------------------------------- | ------------------------ | -------------------------------------------------------------------------------------------- |
| [`backtickjs.dev`](backtickjs.dev)     | `https://backtickjs.dev` | Backtick.js's website and docs, a Vercel Function: Hono routes that serve each page as HTML. |
| [`vscode-extension`](vscode-extension) | the editor               | The Backtick.js VS Code extension.                                                           |

## Deploying

`backtickjs.dev` is a Vercel project connected to this repo, with its folder as its root directory. A push to `main` deploys it when its folder, a workspace package it depends on, or its part of the lockfile changed: its `ignoreCommand` (`vercel.json`) asks `turbo query affected` against the commit last deployed, or `HEAD^` for a deployment Vercel didn't start from a push. A production deployment goes live only once CI's `check` job passes on its commit (a Deployment Check); a pull request gets a preview.
