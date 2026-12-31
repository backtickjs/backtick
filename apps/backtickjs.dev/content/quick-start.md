In three steps, you'll have an Expo app on your phone where every screen comes from your server.

## 1. Create your app

```sh
npx create-backtick-app@latest my-app --template expo
cd my-app
```

For syntax highlighting and autocomplete, install the [VS Code extension](https://marketplace.visualstudio.com/items?itemName=backtickjs.backtick-vscode).

## 2. Run it

```sh
npm run server  # starts your server
npm start       # starts Expo, in a second terminal
```

Press `i` for the iOS simulator or `a` for Android, or scan the QR code with Expo Go on your phone.

![The Home screen](/images/template-home.webp)

## 3. Make a change

In `server/screens/Home.tsx`, change "Welcome to" to "Hello from" and save. The app reloads with your change.

In production, that's a deploy: people get the new Home the next time they start the app. [How it works](/docs/how-it-works/) explains why.
