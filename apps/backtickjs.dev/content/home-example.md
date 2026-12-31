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
