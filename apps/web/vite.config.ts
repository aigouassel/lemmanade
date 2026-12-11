import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // En dev, le front appelle /api/* et Vite relaie vers l'API Hono :
    // même origine côté navigateur, donc pas de CORS à configurer.
    proxy: {
      "/api": "http://localhost:8787",
    },
  },
});
