import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The API runs on 8000 in dev; proxying keeps the frontend origin-agnostic so
// the same build works when both are served together in production.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: { "/api": { target: "http://127.0.0.1:8000", changeOrigin: true } },
  },
});
