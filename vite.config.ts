import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: process.env.PORT ? parseInt(process.env.PORT) : 5173,
    host: "0.0.0.0",
    strictPort: false,
    allowedHosts: [
      "localhost",
      "127.0.0.1",
      "recreationfreontend.onrender.com",
    ],
  },
})
