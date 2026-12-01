## Server

Each route renders a screen:

```tsx file=template-expo/server/index.tsx

```

`/` sets up a stack, whose screens are your server's other routes:

```tsx file=template-expo/server/Navigator.tsx

```

A screen is a server component that returns client code:

```tsx file=template-expo/server/Home.tsx

```

## Client

It loads its first screen from your server:

```tsx file=template-expo/client/App.tsx

```

It lists the packages a screen may use, and how it loads one:

```ts file=template-expo/client/runtime.ts

```
