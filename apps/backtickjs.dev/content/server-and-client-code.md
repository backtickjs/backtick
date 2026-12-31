A file can mix two kinds of code. **Server code** runs on your server. **Client scripts**, in `` cs`…` ``, are written on the server but run on the client.

```tsx title="server/screens/Post.tsx"
import { prelude } from "@backtickjs/core";
import { db } from "../db.js";

const cs = prelude`
  import { useState } from "react";
  import { Button, Text, View } from "react-native";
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
    <View>
      <Text>{$title}</Text>
      <$Like count={$likes} />
    </View>
  )`;
}
```

- `Post` is a **server component**. It can be async, read your database and use secrets. It returns a client script.
- `Like` is a **client component**: a client script that holds a component. It's a normal React Native component, with state, effects and event handlers.
- `prelude` imports the packages your client scripts use, from your app's [`moduleMap`](/docs/how-it-works/#the-app-runs-it).

When the app opens this screen, your server runs `Post` and sends the client script it returns, with the values filled in. The database code stays on your server.

## Splice server values into client scripts

To **splice** is to insert a server value into a client script. `$title` splices the server variable `title`:

```tsx
const { title } = await db.posts.get(id);
return cs`<Text>{$title}</Text>`;
```

`${…}` splices an expression. It runs on your server, and the client gets the result:

```tsx
return cs`<Text>{${prices.length}} items</Text>`;
```

Client components are spliced too, so they also take a `$`: `<$Like />`. Names from the prelude don't: `<Text>`.

### What you can splice

- Strings, numbers, bigints, booleans, `null` and `undefined`
- Client scripts
- Server components, from a variable, as `$promotion` [below](#decide-on-the-server)
- Arrays and plain objects of any of these

Anything else, such as a `Date`, a `Map` or a server function, is a type error, which `npm run typecheck` shows. Convert it first:

```tsx
const date = post.createdAt.toLocaleDateString("en-US");
return cs`<Text>{$date}</Text>`;
```

### Send only what you show

`$user.name` sends all of `user` to the client, then reads `name` there. If `user` has private fields, pick what you need on the server:

```tsx
// Sends the whole user, email included
return cs`<Text>{$user.name}</Text>`;

// Sends only the name
const { name } = user;
return cs`<Text>{$name}</Text>`;
```

## Decide on the server

Your server can choose what each user gets, as in an A/B test:

```tsx
async function Promotion({ userId }: { userId: string }) {
  if (await flags.get("promo", userId)) {
    return cs`<Text>Free shipping this week</Text>`;
  }
  return null;
}

export function Cart({ userId }: { userId: string }) {
  const promotion = <Promotion userId={userId} />;
  return cs`(
    <View>
      <Text>Your cart</Text>
      {$promotion}
    </View>
  )`;
}
```

The client only receives the result: without the promotion, its text is never sent. You can reword the promotion, change who sees it or end the test, all without an app update.

## Use client scripts for styles and functions

A client script can hold any value, not only a component:

```tsx
const styles = cs`StyleSheet.create({
  likes: { fontSize: 14, fontWeight: "600" },
})`;

const formatLikes = cs`(count: number) =>
  count === 1 ? "1 like" : count + " likes"`;

export function Likes({ count }: { count: number }) {
  return cs`(
    <Text style={$styles.likes}>
      {$formatLikes($count)}
    </Text>
  )`;
}
```

To use them in other files, export and import them as usual.

## Choose a server or client component

| You need to                                 | Use                |
| ------------------------------------------- | ------------------ |
| Read data, use secrets                      | A server component |
| Choose what to show for this user           | A server component |
| Respond to taps and typing                  | A client component |
| Use hooks, such as `useState`               | A client component |
| Use the device, such as its camera or theme | A client component |

Start with a server component, and add client components for the parts people interact with.
