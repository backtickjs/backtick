After the [Quick start](/docs/), your app has two screens, **Home** and **How it works**:

![The Home screen](/images/template-home.webp) ![The How it works screen](/images/template-how-it-works.webp)

## `client/`

The app starts here and loads its first screen from `/`:

```tsx file=template-expo/client/App.tsx

```

`runtime.ts` sets your server's URL and the packages screens can use:

```ts file=template-expo/client/runtime.ts

```

## `server/`

Each route of your server sends client code to the phone:

```tsx file=template-expo/server/index.tsx

```

Home is a server component that runs per request and returns client code:

```tsx file=template-expo/server/screens/Home.tsx

```

Navigator puts Home in a stack and sends both in one response:

```tsx file=template-expo/server/screens/Navigator.tsx

```

Opening How it works loads `/how-it-works` from your server:

```tsx file=template-expo/server/components/FetchedScreen.tsx

```
