import backtick from "@backtickjs/vite-plugin";
import devServer from "@hono/vite-dev-server";
import { defineConfig } from "vite";
import solid from "vite-plugin-solid";

export default defineConfig({
  plugins: [
    // The scripts, compiled by Backtick.js; then the rest by Solid's compiler,
    // the server's JSX drawn by `@backtickjs/jsx-solid`.
    backtick(),
    solid({ solid: { moduleName: "@backtickjs/jsx-solid/jsx-runtime" } }),
    // `vite` serves the app's routes, compiled again where they changed.
    devServer({ entry: "server/app.tsx" }),
  ],
  // `vite build` builds both, the client and the server.
  builder: {},
  build: { target: "esnext" },
  environments: {
    client: {
      build: {
        outDir: "dist/client",
        manifest: true,
        rolldownOptions: {
          input: { client: "client/index.ts", styles: "client/styles.css" },
        },
      },
    },
    ssr: {
      build: {
        outDir: "dist/server",
        // `public/` is the client's, served from `dist/client`.
        copyPublicDir: false,
        rolldownOptions: { input: { index: "server/index.tsx" } },
      },
    },
  },
});
