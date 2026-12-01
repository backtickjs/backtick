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

Scan the QR code with Expo Go, or press `a`, `i` or `w` for Android, iOS or the web: your server sends every screen. Your phone loads them from your computer on port 3000, so keep both on the same Wi-Fi. Edit `server/Home.tsx` and save: it reloads.

Run `npm run typecheck` to check your server, its ClientScripts and your app, or get [Backtick.js for VS Code](https://marketplace.visualstudio.com/items?itemName=backtickjs.backtick-vscode) to check them as you type.
