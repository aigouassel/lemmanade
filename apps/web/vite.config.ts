import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // In dev, the web app calls /api/* and Vite proxies to the Hono API:
    // same origin for the browser, so no CORS to configure.
    proxy: {
      "/api": "http://localhost:8787",
    },
  },
});
