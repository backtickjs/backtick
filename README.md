<a href="https://backtickjs.dev/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.png" />
    <img src="assets/banner.png" alt="Backtick.js: fully server-driven React Native." />
  </picture>
</a>

<br />

[![npm](https://img.shields.io/npm/v/@backtickjs/core)](https://www.npmjs.com/package/@backtickjs/core)
[![license: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

## What is Backtick.js?

Next.js for mobile. Ship your React Native app as fast as a website, and keep
it fully native.

[Website](https://backtickjs.dev) · [Docs](https://backtickjs.dev/docs/) ·
[VS Code extension](https://marketplace.visualstudio.com/items?itemName=backtickjs.backtick-vscode)

## What it looks like

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/example-dark.png" />
  <img src="assets/example.png" width="760" alt="A server file: a client component, Like, that counts taps on the phone, and a server component, Post, that reads a post from the database and draws its title and a Like with its count, served by a Hono route." />
</picture>

<details>
<summary>The code, to copy</summary>

```tsx
import { createRender } from "@backtickjs/bundler";
import { cs } from "@backtickjs/core";
import { Hono } from "hono";
import { db } from "./db.js";

// Use in cs`…`, with $.
import { useState } from "react" with { backtick: "client" };
import { Pressable, Text } from "react-native" with { backtick: "client" };

// Runs on the phone.
const Like = cs`(props: { count: number }) => {
  const [count, setCount] = $useState(props.count);
  return (
    <$Pressable onPress={() => setCount(count + 1)}>
      <$Text>♥ {count}</$Text>
    </$Pressable>
  );
}`;

// Runs on your server, for each request.
async function Post({ id }: { id: string }) {
  const { title, likes } = await db.posts.get(id);
  return cs`(
    <>
      <$Text>{$title}</$Text>
      <$Like count={$likes} />
    </>
  )`;
}

const app = new Hono();
const render = createRender();

app.get("/posts/:id", (c) =>
  render(c.req.raw, <Post id={c.req.param("id")} />),
);

export default app;
```

</details>

## Quick start

```sh
npx create-expo-app@latest my-app --template @backtickjs/template-expo
cd my-app
npm run server  # your server
npm start       # your app, in another terminal
```
