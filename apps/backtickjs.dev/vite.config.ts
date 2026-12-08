import backtick from "@backtickjs/vite-plugin";
import { defineConfig } from "vite";
import solid from "vite-plugin-solid";

// The site as Vercel runs it, in dist/: its scripts compiled by Backtick.js,
// then the rest by Solid's compiler, for the server.
export default defineConfig({
  plugins: [
    backtick(),
    solid({ solid: { moduleName: "@backtickjs/jsx-solid/jsx-runtime" } }),
  ],
  build: {
    ssr: true,
    outDir: "dist",
    target: "esnext",
    rolldownOptions: {
      input: {
        app: "src/app.tsx",
        css: "src/css.ts",
        content: "src/content.ts",
        dev: "src/dev.ts",
      },
      output: { entryFileNames: "[name].js", chunkFileNames: "[name].js" },
    },
  },
});
