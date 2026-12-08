import { createServer as createHttpServer } from "node:http";
import { getRequestListener } from "@hono/node-server";
import type { Hono } from "hono";
import { createServer } from "vite";

// The app in development: Vite serves the client's files, and compiles the
// server's again where they changed, so a save shows on the next load.
const vite = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
});

createHttpServer((request, response) => {
  vite.middlewares(request, response, async () => {
    try {
      const { app } = (await vite.ssrLoadModule("/server/app.tsx")) as {
        app: Hono;
      };
      await getRequestListener(app.fetch)(request, response);
    } catch (error) {
      vite.ssrFixStacktrace(error as Error);
      console.error(error);
      response.statusCode = 500;
      response.end(String(error));
    }
  });
}).listen(3000, () => {
  console.log("Backtick.js server on http://localhost:3000");
});
