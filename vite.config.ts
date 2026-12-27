import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), viteSingleFile()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  // Inline all assets so the single-file build works offline.
  build: {
    assetsInlineLimit: 100_000_000,
  },
  server: {
    host: true,
    port: 5173,
    // Allow the Arena live-preview proxy host (and any *.e2b.app) to reach the dev server.
    allowedHosts: true,
  },
});
