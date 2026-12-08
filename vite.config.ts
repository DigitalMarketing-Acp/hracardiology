import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";

// Force Chrome (instead of the system default browser) for server.open
process.env.BROWSER = "chrome";

const base = process.env.VITE_BASE ?? "/";

// Prefix hard-coded "/images/..." paths with the deploy base (e.g. GitHub Pages sub-path)
const prefixImages = {
  name: "prefix-images",
  enforce: "pre" as const,
  transform(code: string, id: string) {
    if (base === "/" || !/\/src\/.*\.(tsx?|jsx?)$/.test(id.replace(/\\/g, "/"))) return null;
    return code.replace(/(["'])\/images\//g, `$1${base}images/`);
  },
};

export default defineConfig({
  base,
  plugins: [prefixImages, react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "src") } },
  server: { port: 5173, open: true },
});
