import { Hono } from "hono";
import { compress } from "hono/compress";
import { toHtml } from "./html.js";
import { Home } from "./pages/Home.js";
import { HowItWorks } from "./pages/HowItWorks.js";

// The app's routes, as production (index.tsx) and development (dev.ts) serve
// them.
export const app = new Hono();
app.use(compress());

app.get("/", async (c) => {
  return c.html(await toHtml("Backtick.js", <Home />));
});
app.get("/how-it-works", async (c) => {
  return c.html(await toHtml("How it works", <HowItWorks />));
});
