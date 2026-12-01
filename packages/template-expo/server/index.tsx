import { createRender } from "@backtickjs/bundler";
import { reloadExpo } from "@backtickjs/expo/server";
import { serve } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { Home } from "./Home.js";
import { HowItWorks } from "./HowItWorks.js";
import { Navigator } from "./Navigator.js";

const onBundlerError = (error: Error, request: Request) => {
  const path = new URL(request.url).pathname;
  console.error(`${path}: ${error.message}`);
};
const render = createRender({ onBundlerError });

const app = new Hono();
app.use(cors());
app.use("/assets/*", serveStatic({ root: "./server" }));

app.get("/", (c) => {
  const origin = new URL(c.req.url).origin;
  return render(c.req.raw, <Navigator home={<Home origin={origin} />} />);
});
app.get("/how-it-works", (c) => {
  return render(c.req.raw, <HowItWorks />);
});

serve({ fetch: app.fetch, port: 3000 }, () => reloadExpo());
