How you ship a change depends on what you changed. Most of the time, you only deploy your server.

| What you changed                              | What to do                                                                                        |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `server/`                                     | Deploy your server                                                                                |
| `client/`, or a package without native code   | Send an over-the-air update, such as [EAS Update](https://docs.expo.dev/eas-update/introduction/) |
| A package with native code, or the app's icon | Release a new build                                                                               |

## Before your first release

1. Deploy your server to any host that runs Node 22.15 or later, and start it with:

   ```sh
   node --import @backtickjs/node-plugin server/index.tsx
   ```

2. Set your server's URL in `client/runtime.ts`, in place of `https://api.yourapp.com`.
3. [Build your app](https://docs.expo.dev/build/introduction/) and release it, like any Expo app.

## When a change needs both

A screen that uses a new package needs an app that has it. Ship the app first:

1. Add the package to your app, and release the update.
2. Wait until people have it.
3. Deploy the screen that uses it.

An app without the package shows its error screen instead, until it's updated.
