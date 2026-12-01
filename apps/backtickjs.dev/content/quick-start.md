In two steps, you'll have an Expo app on your phone where every screen comes from your server.

## 1. Create your app

```sh
npx create-expo-app@latest my-app --template @backtickjs/template-expo
cd my-app
```

## 2. Run it

```sh
npm run server  # your server
npm start       # your app, in another terminal
```

Your app opens on **Home**, which links to **How it works**:

![The Home screen](/images/template-home.webp) ![The How it works screen](/images/template-how-it-works.webp)
