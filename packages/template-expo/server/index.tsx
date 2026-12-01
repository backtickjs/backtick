import { createRender } from "@backtickjs/bundler";
import { reloadExpo } from "@backtickjs/expo/server";
import { serve } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { Explore } from "./screens/Explore.js";
import { Home } from "./screens/Home.js";
import { Navigator } from "./screens/Navigator.js";

const render = createRender({
  onBundlerError: (error, request) =>
    console.error(`${new URL(request.url).pathname}: ${error.message}`),
});
const app = new Hono();
app.use(cors());

app.get("/", (c) => {
  const origin = new URL(c.req.url).origin;
  return render(c.req.raw, <Navigator origin={origin} />);
});
app.get("/home", (c) => {
  const origin = new URL(c.req.url).origin;
  return render(c.req.raw, <Home origin={origin} />);
});
app.get("/explore", (c) => {
  const origin = new URL(c.req.url).origin;
  return render(c.req.raw, <Explore origin={origin} />);
});
app.use("/assets/*", serveStatic({ root: "./server" }));

serve({ fetch: app.fetch, port: 3000 }, () => reloadExpo());
