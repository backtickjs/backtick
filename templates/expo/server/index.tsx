import { createRender } from "@backtickjs/bundler";
import { reloadExpo } from "@backtickjs/expo/server";
import { serve } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { Explore } from "./explore.js";
import { Home } from "./home.js";
import { Navigator } from "./navigator.js";

const render = createRender({ onBundlerError: console.error });
const app = new Hono();
app.use(cors());

// This server's address, which the screens load images and other screens from.
const originOf = (url: string) => new URL(url).origin;

app.get("/", (c) =>
  render(c.req.raw, <Navigator origin={originOf(c.req.url)} />),
);
app.get("/home", (c) =>
  render(c.req.raw, <Home origin={originOf(c.req.url)} />),
);
app.get("/explore", (c) =>
  render(c.req.raw, <Explore origin={originOf(c.req.url)} />),
);
app.use("/assets/*", serveStatic({ root: "./server" }));

serve({ fetch: app.fetch, port: 3000 }, () => reloadExpo());
