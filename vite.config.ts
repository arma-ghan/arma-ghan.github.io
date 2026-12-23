import { copyFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath, URL } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

function spaFallback() {
  return {
    name: "spa-github-pages-fallback",
    closeBundle() {
      const indexHtml = resolve("dist/index.html");
      if (existsSync(indexHtml)) {
        copyFileSync(indexHtml, resolve("dist/404.html"));
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), spaFallback()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  server: {
    host: true,
    port: 5173,
    strictPort: true,
  },
});
