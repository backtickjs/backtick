<p>
  <a href="https://backtickjs.dev/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/logo-dark.svg" />
      <img src="assets/logo.svg" alt="Backtick.js" width="300" />
    </picture>
  </a>
</p>

[![npm](https://img.shields.io/npm/v/@backtickjs/core)](https://www.npmjs.com/package/@backtickjs/core)
[![license: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

Backtick.js is an open-source framework for serving React Native screens
directly from your server. Each screen is fetched from your server when it
opens, so changes go live as soon as you deploy. No app update or restart
required.

## Why Backtick.js?

A code change can be ready long before it reaches most users.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/rollout-dark.svg">
  <img src="assets/rollout.svg" alt="Line chart: share of traffic on the new version, by days after a deploy. Backtick.js is at 100% from the moment of the deploy, because each screen is fetched from your server when it opens. EAS Update is at about 70% after 1 day, 86% after 2 and 93% after 3, because it downloads first and runs on the next launch. A store release is at about 1% after 1 day, 45% after 2 and 78% after 3, because it waits for review, then for people to update." width="830">
</picture>

With Backtick.js, every deploy goes live instantly. That means:

- **Ship features faster.** Release each one when it's ready, with no release train to wait for.
- **Instant hotfixes and rollbacks.** Both are just a deploy. Users get the fix the next time they open the screen.
- **Faster experiments.** An A/B test is an `if` on your server. It starts when you deploy, so you get results sooner.
- **Fewer versions to support.** Every new open gets the latest screen, so old ones don't linger for months.

## What it looks like

A file can mix two kinds of code. Server code runs on your server. Client
scripts, in `` cs`…` ``, are written on the server but run on the client.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/example-dark.svg" />
  <img src="assets/example.svg" width="830" alt="A React Native screen in one server file. A Like component runs on the client and counts taps. A Post component runs on the server: it reads a post from the database and returns its title and a Like with its count." />
</picture>

<details>
<summary>The code, to copy</summary>

```tsx
import { prelude } from "@backtickjs/core";
import { db } from "../db.js";

const cs = prelude`
  import { useState } from "react";
  import { Button, Text } from "react-native";
`;

// Runs on the client
const Like = cs`(props: { count: number }) => {
  const [count, setCount] = useState(props.count);
  return (
    <Button
      title={"♥ " + count}
      onPress={() => setCount(count + 1)}
    />
  );
}`;

// Runs on the server, for each request
export async function Post({ id }: { id: string }) {
  const { title, likes } = await db.posts.get(id);
  return cs`(
    <>
      <Text>{$title}</Text>
      <$Like count={$likes} />
    </>
  )`;
}
```

</details>

## Quick start

```sh
npx create-backtick-app@latest my-app --template expo
```

For syntax highlighting and autocomplete, install the
[VS Code extension](https://marketplace.visualstudio.com/items?itemName=backtickjs.backtick-vscode).

## Documentation

The documentation is available on [backtickjs.dev](https://backtickjs.dev/docs/).
