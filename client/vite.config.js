// Configures Vite and proxies API calls during local development.
// Docker nginx provides the same /api proxy in production.

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { port: 3000, proxy: { "/api": "http://localhost:5000" } },
});
