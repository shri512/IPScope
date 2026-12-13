import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// GitHub Pages project sites are served from /<repo>/. Set VITE_BASE to "/" for
// a custom domain or a user/org root site.
export default defineConfig({
  base: process.env.VITE_BASE ?? "/IPScope/",
  plugins: [react(), tailwindcss()],
});
