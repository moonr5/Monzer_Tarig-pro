import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Served from GitHub Pages at https://moonr5.github.io/Monzer_Tarig-pro/
export default defineConfig({
  base: "/Monzer_Tarig-pro/",
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    host: true,
  },
});
