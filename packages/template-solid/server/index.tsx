import { serve } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";
import { Hono } from "hono";
import { compress } from "hono/compress";
import { toHtml } from "./html.js";
import { Home } from "./pages/Home.js";
import { HowItWorks } from "./pages/HowItWorks.js";

const app = new Hono();
app.use(compress());

app.get("/", async (c) => {
  return c.html(await toHtml("Backtick.js", <Home />));
});
app.get("/how-it-works", async (c) => {
  return c.html(await toHtml("How it works", <HowItWorks />));
});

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
