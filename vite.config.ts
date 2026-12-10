import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// Builds to one self-contained HTML file, so the guide can be saved to a phone and used offline.
export default defineConfig({
  plugins: [react(), tailwindcss(), viteSingleFile()],
  server: { port: 5174 },
  preview: { port: 5174 },
});
