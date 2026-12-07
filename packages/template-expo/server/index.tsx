import { createRender } from "@backtickjs/bundler";
import { cs } from "@backtickjs/core";
import { reloadExpo } from "@backtickjs/expo/server";
import { serve } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";
import { Hono } from "hono";
import { compress } from "hono/compress";
import { cors } from "hono/cors";
import { Home } from "./screens/Home.js";
import { HowItWorks } from "./screens/HowItWorks.js";
import { Navigator } from "./screens/Navigator.js";

const app = new Hono();
const render = createRender();
app.use(compress());
app.use(cors());

app.get("/", (c) => {
  const origin = new URL(c.req.url).origin;
  const home = <Home origin={origin} />;
  return render(c.req.raw, cs`<$Navigator home={$home} />`);
});
app.get("/how-it-works", (c) => {
  return render(c.req.raw, <HowItWorks />);
});

app.use("/assets/*", serveStatic({ root: "./server" }));

serve({ fetch: app.fetch, port: 3000 }, () => {
  console.log("Backtick.js server on port 3000");
  reloadExpo();
});
