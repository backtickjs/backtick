import { serve } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";
import { app } from "./app.js";

// The app in production: its routes, then the client's built files.
app.use(
  "/assets/*",
  serveStatic({
    root: "./dist/client",
    onFound: (_path, c) => {
      c.header("Cache-Control", "public, max-age=31536000, immutable");
    },
  }),
);
app.use("*", serveStatic({ root: "./dist/client" }));

serve({ fetch: app.fetch, port: 3000 }, () => {
  console.log("Backtick.js server on http://localhost:3000");
});
