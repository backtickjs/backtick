import { defineConfig } from "vite";

export default defineConfig({
  build: {
    outDir: "dist/client",
    target: "esnext",
    manifest: true,
    rolldownOptions: {
      input: { client: "client/index.ts", styles: "client/styles.css" },
    },
  },
});
