## 1. Create your app

Start from the Expo template (Node 22.15 or later):

```sh
npx create-expo-app@latest my-app --template @backtickjs/template-expo
cd my-app
```

## 2. Run it

Start your server:

```sh
npm run dev:server
```

Start your app in another terminal:

```sh
npm start
```

Scan the QR code with Expo Go, or press `a`, `i` or `w` for Android, iOS or the web: your server sends every screen. Your phone loads them from your computer on port 3000, so keep both on the same Wi-Fi. Edit `server/screens/Home.tsx` and save: it reloads.

Run `npm run typecheck` to check your server, its ClientScripts and your app, or get [Backtick.js for VS Code](https://marketplace.visualstudio.com/items?itemName=backtickjs.backtick-vscode) to check them as you type.

## 3. Your server

Each route renders a screen:

```tsx file=template-expo/server/index.tsx

```

A screen is a server component that returns client code:

```tsx file=template-expo/server/screens/Home.tsx

```

## 4. Your app

It loads its first screen from your server:

```tsx file=template-expo/client/App.tsx

```

It lists the packages a screen may use, and how it loads one:

```ts file=template-expo/client/runtime.ts

```
