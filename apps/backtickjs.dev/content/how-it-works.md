A Backtick.js project is an Expo app and a server. The app is mostly empty: it fetches each screen from your server when someone opens it.

```text
client/
  App.tsx       Loads the first screen
  runtime.ts    Server URL and packages
server/
  index.tsx     Routes, one for each screen
  screens/      The screens
  components/   What the screens share
```

Here is what happens when someone opens the app.

## The app asks for a screen

```tsx title="client/App.tsx"
const [screen, setScreen] = useState(() =>
  runtime.load<ReactNode>("/"),
);
```

`runtime.load` fetches `/` from your server. `App` shows the screen when it arrives, or an error screen if it can't load.

## Your server sends it

```tsx title="server/index.tsx"
app.get("/", (c) => {
  const home = <Home />;
  return render(c.req.raw, cs`<$Navigator home={$home} />`);
});
```

This route sends `Home` inside the app's navigator. Code in `` cs`…` `` is a **client script**: you write it on your server, and it runs in the app. `$` puts a value from your server into it.

`render` runs your [server components](/docs/server-and-client-code/) and answers with JavaScript: the client scripts they return, with your server's values filled in.

This example uses [Hono](https://hono.dev), but `render` works with any server that uses the standard `Request` and `Response`.

## The app runs it

The app runs that JavaScript with the packages it already has, which are listed in its runtime:

```ts title="client/runtime.ts"
export const runtime = createRuntime({
  moduleMap: {
    react: React,
    "react-native": ReactNative,
    // …
  },
  installedPackages,
  origin,
});
```

- `moduleMap` lists the packages your screens can use.
- `installedPackages` has their versions. The app sends them with each request, so your server can check which versions an app has.
- `origin` is your server's URL: your computer in development. Set the production URL in this file before you release your app.

The result is a normal React Native screen, with native views.

## The next screen works the same way

<!-- prettier-ignore -->
```tsx title="server/screens/Navigator.tsx"
<$Stack.Screen
  name="HowItWorks"
  options={{ title: "How it works" }}
>
  {() => <$FetchedScreen src="/how-it-works" />}
</$Stack.Screen>
```

`FetchedScreen` loads `/how-it-works` from your server each time someone opens the screen. That's why a change is live as soon as you deploy: the next person to open the screen gets the new version. `Home` and the navigator come with `/`, so they update the next time the app starts.

## Ship a change

| What you changed                              | What to do                                                                                        |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `server/`                                     | Deploy your server                                                                                |
| `client/`, or a package without native code   | Send an over-the-air update, such as [EAS Update](https://docs.expo.dev/eas-update/introduction/) |
| A package with native code, or the app's icon | Release a new build                                                                               |
